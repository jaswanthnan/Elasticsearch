const { MongoClient } = require('mongodb');
const { Client } = require('@elastic/elasticsearch');

// Setup MongoDB
const mongoUrl = 'mongodb://localhost:27017';
const mongoClient = new MongoClient(mongoUrl);

// Setup Elasticsearch
const esClient = new Client({
  node: 'http://localhost:9200',
});

const INDEX_NAME = 'candidates';

async function syncData() {
  try {
    // 1. Connect to MongoDB
    await mongoClient.connect();
    const db = mongoClient.db('talent_db');
    const candidates = await db.collection('candidates').find({}).toArray();

    console.log(`Found ${candidates.length} candidates in MongoDB.`);

    // 2. Clear or Create Elasticsearch Index
    const exists = await esClient.indices.exists({ index: INDEX_NAME });
    if (exists) {
      await esClient.indices.delete({ index: INDEX_NAME });
      console.log(`Deleted existing index: ${INDEX_NAME}`);
    }

    // 3. Define Mapping (Schema)
    await esClient.indices.create({
      index: INDEX_NAME,
      body: {
        mappings: {
          properties: {
            name: { type: 'text' },
            skills: { type: 'keyword' }, // keyword is better for exact matching/filtering
            experience: { type: 'integer' },
            location: { type: 'text' },
            about: { type: 'text', analyzer: 'standard' } // text is for full-text search
          }
        }
      }
    });
    console.log(`Created index: ${INDEX_NAME} with mapping.`);

    // 4. Indexing Data (Bulk operation is more efficient)
    const operations = candidates.flatMap(doc => {
      // Remove MongoDB _id to avoid conflicts or use it as ES id
      const { _id, ...body } = doc;
      return [
        { index: { _index: INDEX_NAME, _id: _id.toString() } },
        body
      ];
    });

    const bulkResponse = await esClient.bulk({ refresh: true, body: operations });

    if (bulkResponse.errors) {
      console.error('Bulk indexing errors occurred');
    } else {
      console.log(`Successfully synced ${candidates.length} documents to Elasticsearch.`);
    }

  } catch (error) {
    console.error('Sync failed:', error);
  } finally {
    await mongoClient.close();
  }
}

syncData();
