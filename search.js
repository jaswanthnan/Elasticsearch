const { Client } = require('@elastic/elasticsearch');
const esClient = new Client({ node: 'http://localhost:9200' });

async function runSearch(searchTerm) {
  console.log(`\n--- Searching for: "${searchTerm}" ---`);
  
  const result = await esClient.search({
    index: 'candidates',
    body: {
      query: {
        multi_match: {
          query: searchTerm,
          fields: ['name', 'skills', 'about', 'location'],
          fuzziness: 'AUTO' // Handles typos!
        }
      }
    }
  });

  const hits = result.hits.hits;
  console.log(`Found ${hits.length} results:`);
  
  hits.forEach((hit, index) => {
    console.log(`${index + 1}. ${hit._source.name} (Score: ${hit._score.toFixed(2)})`);
    console.log(`   Skills: ${hit._source.skills.join(', ')}`);
    console.log(`   About: ${hit._source.about}\n`);
  });
}

async function start() {
  await runSearch('Nodejs'); // Exact-ish
  await runSearch('React');  
  await runSearch('Lonon');  // Typo (London) - Fuzzy search will catch it
}

start().catch(console.error);
