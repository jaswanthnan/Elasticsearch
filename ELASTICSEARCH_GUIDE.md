# Elasticsearch & MongoDB Integration Guide

## 1. Core Concepts

| Concept | Description |
| :--- | :--- |
| **Document** | The basic unit of information which can be indexed (like a row in SQL or a document in MongoDB). It is expressed in JSON. |
| **Index** | A collection of documents that have somewhat similar characteristics (like a table in SQL or a collection in MongoDB). |
| **Mapping** | The process of defining how a document, and the fields it contains, are stored and indexed (like a schema in SQL). |

---

## 2. MongoDB vs. Elasticsearch

| Feature | MongoDB | Elasticsearch |
| :--- | :--- | :--- |
| **Primary Use** | General-purpose Database | Full-text Search & Analytics Engine |
| **Data Structure** | BSON (Document-based) | JSON (Inverted Index) |
| **Querying** | Rich CRUD & Aggregations | Powerful Full-text search (Fuzzy, Synonyms) |
| **Storage** | Document storage | Highly optimized Inverted Indexes |
| **Consistency** | ACID (per document) | Near Real-time (1s refresh interval) |

> [!TIP]
> **Better Together:** Use MongoDB as your "Source of Truth" for transactional data and sync relevant fields to Elasticsearch for "Lightning Fast Search".

---

## 3. Kibana Dev Tools

Once your containers are running, visit `http://localhost:5601`. Go to **Management -> Dev Tools**.

### Basic Commands:

**1. Check Cluster Health:**
```http
GET /_cluster/health
```

**2. Create a Document:**
```http
POST /candidates/_doc/1
{
  "name": "John Doe",
  "skills": ["JavaScript", "Node.js", "Elasticsearch"],
  "experience": 5
}
```

**3. Simple Search:**
```http
GET /candidates/_search
{
  "query": {
    "match": {
      "skills": "Node.js"
    }
  }
}
```

---

## 4. Why Sync MongoDB to Elasticsearch?

While MongoDB has basic text search, Elasticsearch offers:
1. **Fuzzy Search:** Handles typos (e.g., searching "Elastic" finds "Alastic").
2. **Relevance Scoring:** Ranks results based on how well they match.
3. **Aggregations:** Extremely fast analytical queries (e.g., count candidates by skill).
4. **Synonyms:** Searching "JS" can find "JavaScript".
