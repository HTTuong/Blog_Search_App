# BlogSearch: ElasticSearch-Powered Article Search

## 🚀 Live Demo

- Website: `https://blog-search-frontend-468158303092.us-central1.run.app/`
- API: `https://blog-search-backend-468158303092.us-central1.run.app/`

## 📋 What I Built

BlogSearch is a full-stack application that demonstrates why ElasticSearch is
fundamentally better for search than traditional databases. I built a system
where users can search blog articles and get results that feel intelligent such
as understanding typos, ranking by relevance, and helping discover content
through smart filters.

## 🎯 Key Design Decisions

### 1\. Why ElasticSearch Over Database Search?

I chose ElasticSearch because traditional database searches have fundamental
limitations. SQL queries treat search as binary, something either matches or
doesn't. ElasticSearch understands that some matches are better than others.
When users search for "JavaScript tutorial," it knows that an article with that
exact title should rank higher than one that mentions JavaScript once in a
footnote. This understanding of relevance is what makes search feel intelligent
rather than just functional.

### 2\. Index Design Built for Real Search Patterns

My index design reflects how people actually search. I created two specialized
analyzers for different search experiences:

**Custom Analyzer for Precision Search:**

```
"custom_analyzer": {
  "type": "custom",
  "tokenizer": "standard",
  "filter": [
    "lowercase",      // "JavaScript" = "javascript"
    "asciifolding",   // "café" = "cafe"
    "stop",           // Remove "the", "and", "a"
    "snowball",       // "running" = "run"
    "english_synonyms" // "JavaScript" = "JS"
  ]
}
```

**Autocomplete Analyzer for Real-Time Suggestions:**

```
"autocomplete_analyzer": {
  "type": "custom",
  "tokenizer": "standard",
  "filter": [
    "lowercase",
    "asciifolding",
    "autocomplete_filter"  // Creates edge n-grams
  ]
},
"autocomplete_filter": {
  "type": "edge_ngram",
  "min_gram": 2,    // Start from 2 characters
  "max_gram": 20    // Up to 20 characters
}
```

The autocomplete analyzer is what makes real-time suggestions work. When users
type "javasc," it creates n-grams like: "ja", "jav", "java", "javas", "javasc".
This allows instant matching as users type, giving users feedback before they
even finish their query.

I also built separate field types for different search needs:

```
"title": {
  "type": "text",
  "analyzer": "custom_analyzer",
  "fields": {
    "keyword": { "type": "keyword" },     // Exact matching
    "autocomplete": {                     // Real-time suggestions
      "type": "text",
      "analyzer": "autocomplete_analyzer",
      "search_analyzer": "custom_analyzer"  // Search with normal analyzer
    }
  }
}
```

This approach uses more storage but delivers faster, more accurate results
because each search pattern gets optimized handling.

### 3\. Four-Tier Relevance Scoring System

Instead of treating all searches the same, I built a layered approach that
handles different user intentions:

**Tier 1: Exact Title Matches** - When the search exactly matches an article
title, it gets a massive 12x boost because that's usually what users are looking
for.

```
{
  "match_phrase": {
    "title": {
      "query": "JavaScript tutorial",
      "slop": 0,     // No word reordering
      "boost": 12    // Very high priority
    }
  }
}
```

**Tier 2: Phrase Matching** - For searches like "getting started with React"
where the order matters, I allow some word reordering but prioritize keeping
phrases together.

```
{
  "multi_match": {
    "query": "getting started with React",
    "fields": ["title^4", "content^2"],
    "type": "phrase_prefix",
    "slop": 5,        // Allow some word movement
    "boost": 3        // Extra boost for short queries
  }
}
```

**Tier 3: General Search with Typo Tolerance** - This handles typical searches
with fuzzy matching for typos.

```
{
  "multi_match": {
    "query": "javascript tutoral",  // Note the typo
    "fields": ["tags.text^3.5", "title^3", "content^2"],
    "type": "best_fields",
    "fuzziness": "AUTO",            // Auto-adjusts based on word length
    "prefix_length": 1,             // First character must match
    "boost": 2
  }
}
```

**Tier 4: Autocomplete for Real-Time Suggestions** - As users type "javasc", it
instantly suggests "JavaScript."

```
{
  "multi_match": {
    "query": "javasc",
    "fields": ["title.autocomplete^1.5"],
    "type": "phrase_prefix",        // Match from beginning
    "boost": 1
  }
}
```

This tiered approach means an exact title match dominates results, but we still
help users who make typos or use synonyms.

### 4\. Flexible Filtering System

The filtering system provides three fixed dimensions for content discovery. When
users land on the page, they can see all available categories, authors, and tags
upfront. Here's how it works:

```
"aggs": {
  "categories": {
    "terms": { "field": "category.keyword", "size": 10 }
  },
  "authors": {
    "terms": { "field": "author.keyword", "size": 10 }
  },
  "tags": {
    "terms": { "field": "tags", "size": 20 }
  }
}
```

**Fixed Filter Sets:** Unlike systems where filters change based on search
results, BlogSearch shows consistent filtering options from the start. Users see
all categories like "Technology," "Business," "Health" regardless of what they
search for. This design choice makes the interface predictable and users always
know what filtering options are available. Users can alsp apply many filters at
a time such as category, author, tag, date, minimum read time to find the
desired articles.

### 5\. The Function Scoring System:

```
body.query = {
    function_score: {
        query: body.query,  // The four-tier search logic
        functions: [
            {
                filter: { term: { featured: true } },
                weight: 2.0  // Simple 2× boost for featured articles
            }
        ],
        score_mode: 'sum',
        boost_mode: 'multiply'
    }
};
```

**The Function Scoring** applies business rules: featured articles get a 2×
multiplier to their score. The scores combine mathematically
(`score_mode: 'sum'`) and multiply together (`boost_mode: 'multiply'`).

This means featured articles might outrank the non-featured. The beauty is that
this happens transparently: users get better results, and businesses can promote
content, all within the search algorithm itself.

## ⚖️ Trade-offs

### Scope: Focused on Search Excellence

I intentionally kept the scope narrow to focus on search quality. The
application includes sophisticated search, intelligent ranking, and useful
filters but excludes user accounts, social features, and complex analytics. This
focus allowed me to demonstrate ElasticSearch's true value rather than building
yet another blog platform with basic search tacked on.

### Performance vs. Richness

The four-tier scoring system adds query complexity but delivers significantly
better results. Similarly, storing multiple field variants uses more disk space
but enables specialized, fast searches for different patterns. I chose richness
over minimalism because the goal was to showcase what makes ElasticSearch
special, not just what makes it fast.

### Strict Data Validation

I set the index to reject unexpected fields (`dynamic: 'strict'`), which means I
can't add new fields without rebuilding the index. This trade-off prevents
search quality degradation from poorly formatted data but requires more
planning. For a production system, this discipline pays off in consistent search
performance.

### Architecture Complexity

This project employs a clean, modular architecture that cleanly separates
concerns, keeping code readable and maintainable. The backend isolates
Elasticsearch logic within a dedicated service layer, while the frontend follows
a consistent component based structure, both implemented in TypeScript for
clarity. Complexity is deliberately focused on demonstrating search relevance
and indexing, avoiding unnecessary features to ensure the project remains
runnable and understandable.

## 🏗️ Technology Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Zustand, Axios, Vite
- **Backend:** Node.js, Express, TypeScript.
- **Database:** PostgreSQL as the reliable source of truth
- **Search:** ElasticSearch 8.x as the dedicated search engine, Elastic Cloud
- **Deployment:** Google Cloud Run, Cloud Build, Cloud SQL, Logs Explorer.
