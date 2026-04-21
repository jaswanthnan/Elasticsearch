# Elasticsearch & MongoDB Project

This project provides a hands-on introduction to Elasticsearch, focusing on how it integrates with MongoDB for advanced search capabilities.

## 🚀 Getting Started

### 1. Start Services
Run Docker Compose to start MongoDB, Elasticsearch, and Kibana:
```bash
docker-compose up -d
```

### 2. Seed MongoDB
Populate MongoDB with sample candidate data:
```bash
node seed.js
```

### 3. Sync to Elasticsearch
Extract data from MongoDB and index it into Elasticsearch:
```bash
node sync.js
```

### 4. Search Data
Test the search functionality (includes fuzzy search demo):
```bash
node search.js
```

---

## 📂 File Structure

- `docker-compose.yml`: Infrastructure configuration.
- `ELASTICSEARCH_GUIDE.md`: Theory, Core Concepts, and Kibana Dev Tools guide.
- `seed.js`: Populates MongoDB with sample documents.
- `sync.js`: Logic to transfer data from MongoDB to ES and define mappings.
- `search.js`: Demonstrates querying ES with Node.js (Fuzzy search, Multi-match).

---

## 🛠 Next Steps

1. **Try Kibana:** Open [http://localhost:5601](http://localhost:5601) and use the Dev Tools (from the ELASTICSEARCH_GUIDE.md).
2. **Experiment with Mappings:** Change the analyzer in `sync.js` to `english` and see how it affects search results (stemming).
3. **Add more data:** Add more candidates in `seed.js` and re-run the sync.
4. **Learn Aggregations:** Try to count candidates by skill using Elasticsearch aggregations.
