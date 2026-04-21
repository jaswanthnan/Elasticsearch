const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'talent_db';

async function main() {
  await client.connect();
  console.log('Connected successfully to MongoDB');
  const db = client.db(dbName);
  const collection = db.collection('candidates');



  // Cleanup old data
  await collection.deleteMany({});

  // Insert new candidates
  const insertResult = await collection.insertMany(candidates);
  console.log('Inserted Documents:', insertResult.insertedCount);

  process.exit();
}

main().catch(console.error);
