import Article from './models/Article';
import elasticSearchService from './services/elasticsearch/SearchService';
import sequelize from './config/database';
import { ArticleAttributes } from './types/index';

const sampleArticles: Omit<
    ArticleAttributes,
    'id' | 'createdAt' | 'updatedAt' | 'status'
>[] = [
    {
        title: 'Getting Started with ElasticSearch',
        content: `ElasticSearch is a powerful search engine built on Apache Lucene. It provides a distributed, multitenant-capable full-text search engine with an HTTP web interface and schema-free JSON documents. In this beginner-friendly guide, we'll cover installation, basic CRUD operations, and simple search queries.`,
        excerpt:
            'Learn the basics of ElasticSearch and how to implement search in your applications',
        author: 'John Doe',
        category: 'Technology',
        tags: ['elasticsearch', 'search', 'database', 'tutorial', 'beginner'],
        readTime: 8,
        featured: true,
        publishedAt: new Date('2024-01-15')
    },
    {
        title: 'Advanced Search Relevance Tuning',
        content: `Tuning search relevance is both an art and a science. In this advanced guide, we'll explore techniques to improve your search results including field boosting, fuzzy matching, and function score queries. Learn how to balance precision and recall for optimal user experience.`,
        excerpt:
            'Advanced techniques for improving search result relevance in ElasticSearch',
        author: 'Jane Smith',
        category: 'Technology',
        tags: ['elasticsearch', 'relevance', 'search', 'advanced', 'scoring'],
        readTime: 12,
        featured: true,
        publishedAt: new Date('2024-01-20')
    },
    {
        title: 'Building a Blog with React and Node.js',
        content: `Modern web development often involves building single-page applications with React and backend APIs with Node.js. This tutorial walks you through building a complete blog application with user authentication, rich text editing, and search functionality.`,
        excerpt: 'A comprehensive guide to building a modern blog application',
        author: 'Alex Johnson',
        category: 'Web Development',
        tags: ['react', 'nodejs', 'tutorial', 'blog', 'javascript'],
        readTime: 15,
        featured: false,
        publishedAt: new Date('2024-01-25')
    },
    {
        title: 'Machine Learning for Search',
        content: `Machine learning can significantly enhance search functionality. Learn how to integrate ML models with ElasticSearch to provide personalized search results, recommendations, and intelligent filtering using Learning to Rank and collaborative filtering techniques.`,
        excerpt:
            'Integrating machine learning with ElasticSearch for intelligent search',
        author: 'Sarah Chen',
        category: 'Machine Learning',
        tags: [
            'machine-learning',
            'elasticsearch',
            'ai',
            'search',
            'recommendations'
        ],
        readTime: 20,
        featured: true,
        publishedAt: new Date('2024-01-30')
    },
    {
        title: 'Performance Optimization for Search',
        content: `As your search index grows, performance becomes critical. This article covers optimization techniques for ElasticSearch at scale including sharding strategies, query optimization, caching, and hardware considerations.`,
        excerpt: 'Techniques for optimizing ElasticSearch performance at scale',
        author: 'Michael Brown',
        category: 'DevOps',
        tags: [
            'performance',
            'elasticsearch',
            'optimization',
            'scaling',
            'devops'
        ],
        readTime: 10,
        featured: false,
        publishedAt: new Date('2024-02-01')
    },
    {
        title: 'ElasticSearch vs Algolia: Choosing the Right Search Solution',
        content: `When it comes to implementing search functionality, developers often debate between self-hosted ElasticSearch and managed solutions like Algolia. This comparison covers pricing models, scalability, feature sets, and ideal use cases for each platform.`,
        excerpt:
            'A detailed comparison between ElasticSearch and Algolia search solutions',
        author: 'David Wilson',
        category: 'Technology',
        tags: ['elasticsearch', 'algolia', 'search', 'comparison', 'saas'],
        readTime: 12,
        featured: true,
        publishedAt: new Date('2024-02-05')
    },
    {
        title: 'Implementing Fuzzy Search with ElasticSearch',
        content: `Fuzzy search allows users to find relevant results even when they make typos or spelling mistakes. ElasticSearch's built-in fuzzy matching uses the Levenshtein distance algorithm to handle spelling errors. Learn how to configure fuzziness levels and implement phonetic matching.`,
        excerpt:
            'Master fuzzy matching techniques in ElasticSearch for typo-tolerant search',
        author: 'Robert Kim',
        category: 'Technology',
        tags: [
            'fuzzy-search',
            'elasticsearch',
            'typo-tolerance',
            'levenshtein',
            'search'
        ],
        readTime: 14,
        featured: true,
        publishedAt: new Date('2024-02-10')
    },
    {
        title: 'The Complete Guide to ElasticSearch Aggregations',
        content: `Aggregations are one of ElasticSearch's most powerful features, enabling complex data analytics alongside search results. This guide covers bucket aggregations for grouping data, metric aggregations for calculations, and pipeline aggregations.`,
        excerpt:
            'Comprehensive guide to ElasticSearch aggregations for data analytics',
        author: 'David Park',
        category: 'Data Analytics',
        tags: [
            'aggregations',
            'elasticsearch',
            'analytics',
            'facets',
            'statistics'
        ],
        readTime: 18,
        featured: false,
        publishedAt: new Date('2024-02-15')
    },
    {
        title: 'Real-time Search Analytics with ElasticSearch and Kibana',
        content: `Monitoring search performance is crucial for maintaining optimal user experience. Learn how to set up comprehensive analytics using ElasticSearch's search profiling and Kibana's visualization tools to track query performance and user behavior.`,
        excerpt:
            'Setting up real-time search analytics and monitoring with ElasticSearch',
        author: 'Sarah Wilson',
        category: 'DevOps',
        tags: [
            'kibana',
            'monitoring',
            'analytics',
            'elasticsearch',
            'performance'
        ],
        readTime: 11,
        featured: false,
        publishedAt: new Date('2024-02-20')
    },
    {
        title: 'Vector Search with ElasticSearch: Semantic Search Implementation',
        content: `Traditional keyword search has limitations in understanding user intent. Vector search using embeddings enables semantic understanding of queries and documents. This tutorial shows how to integrate machine learning models with ElasticSearch.`,
        excerpt:
            'Implementing semantic search using vector embeddings in ElasticSearch',
        author: 'Alex Johnson',
        category: 'Machine Learning',
        tags: [
            'vector-search',
            'embeddings',
            'semantic-search',
            'machine-learning',
            'knn'
        ],
        readTime: 22,
        featured: true,
        publishedAt: new Date('2024-02-25')
    },
    {
        title: 'ElasticSearch Security Best Practices',
        content: `Securing your ElasticSearch cluster is critical, especially when dealing with sensitive data. This guide covers authentication methods, role-based access control, TLS encryption, network security, and audit logging.`,
        excerpt: 'Essential security practices for ElasticSearch deployments',
        author: 'James Miller',
        category: 'Security',
        tags: [
            'security',
            'authentication',
            'encryption',
            'rbac',
            'elasticsearch'
        ],
        readTime: 16,
        featured: true,
        publishedAt: new Date('2024-03-01')
    },
    {
        title: 'Building Autocomplete with ElasticSearch Completion Suggester',
        content: `Autocomplete significantly improves user experience by suggesting queries as users type. ElasticSearch's completion suggester provides fast, efficient prefix matching with support for contexts and fuzzy matching.`,
        excerpt:
            'Implementing fast and efficient autocomplete features with ElasticSearch',
        author: 'John Doe',
        category: 'Web Development',
        tags: ['autocomplete', 'suggester', 'elasticsearch', 'ux', 'search'],
        readTime: 13,
        featured: false,
        publishedAt: new Date('2024-03-05')
    },
    {
        title: 'Multi-language Search with ElasticSearch',
        content: `Supporting multiple languages in search requires careful consideration of language-specific analyzers, tokenizers, and stemmers. Learn how to configure language-specific analyzers for English, Spanish, Chinese, and other languages.`,
        excerpt:
            'Implementing search functionality that supports multiple languages',
        author: 'Maria Garcia',
        category: 'Internationalization',
        tags: [
            'multilingual',
            'i18n',
            'elasticsearch',
            'language',
            'analyzers'
        ],
        readTime: 17,
        featured: false,
        publishedAt: new Date('2024-03-10')
    },
    {
        title: 'ElasticSearch for E-commerce: Product Search Implementation',
        content: `E-commerce search requires special features like faceted navigation, sorting by multiple criteria, personalized results, and handling product variations. This case study explores how major e-commerce platforms use ElasticSearch.`,
        excerpt: 'Building sophisticated e-commerce search with ElasticSearch',
        author: 'Lisa Wang',
        category: 'E-commerce',
        tags: ['ecommerce', 'products', 'facets', 'elasticsearch', 'filtering'],
        readTime: 19,
        featured: true,
        publishedAt: new Date('2024-03-15')
    },
    {
        title: 'Handling Synonyms in ElasticSearch Search',
        content: `Synonyms are essential for improving search recall - finding documents even when users use different terms. Learn how to configure synonym filters, handle multi-word synonyms, and implement context-aware synonym expansion.`,
        excerpt: 'Configuring and managing synonyms for better search results',
        author: 'Robert Kim',
        category: 'Technology',
        tags: [
            'synonyms',
            'elasticsearch',
            'search-relevance',
            'nlp',
            'analyzers'
        ],
        readTime: 10,
        featured: false,
        publishedAt: new Date('2024-03-20')
    },
    {
        title: 'Geospatial Search with ElasticSearch',
        content: `Location-based search enables features like "find nearby", "within radius", and "along route". ElasticSearch provides powerful geospatial capabilities through geo-point and geo-shape data types.`,
        excerpt:
            'Implementing location-based search features with ElasticSearch',
        author: 'David Park',
        category: 'Geospatial',
        tags: [
            'geospatial',
            'location',
            'maps',
            'elasticsearch',
            'geo-queries'
        ],
        readTime: 15,
        featured: false,
        publishedAt: new Date('2024-03-25')
    },
    {
        title: 'ElasticSearch Indexing Strategies for Large Datasets',
        content: `As datasets grow into millions or billions of documents, indexing strategies become critical. Learn about time-based indices, index lifecycle management, alias patterns, and shard sizing strategies.`,
        excerpt:
            'Strategies for efficiently indexing and managing large datasets',
        author: 'Sarah Wilson',
        category: 'DevOps',
        tags: [
            'indexing',
            'scaling',
            'large-datasets',
            'elasticsearch',
            'sharding'
        ],
        readTime: 20,
        featured: true,
        publishedAt: new Date('2024-04-01')
    },
    {
        title: 'Text Analysis Pipeline in ElasticSearch',
        content: `Understanding ElasticSearch's text analysis pipeline is key to optimizing search quality. This deep dive explores character filters, tokenizers, and token filters, showing how to build custom analyzers for specific use cases.`,
        excerpt:
            'Mastering ElasticSearch text analysis for optimal search quality',
        author: 'Michael Chen',
        category: 'Technology',
        tags: [
            'text-analysis',
            'analyzers',
            'tokenization',
            'elasticsearch',
            'nlp'
        ],
        readTime: 16,
        featured: false,
        publishedAt: new Date('2024-04-05')
    },
    {
        title: 'Implementing Search Relevance with Function Score Queries',
        content: `Function score queries allow you to customize relevance scoring based on multiple factors. Learn how to boost documents based on recency, popularity, user preferences, or custom business logic.`,
        excerpt:
            'Advanced relevance tuning with ElasticSearch function score queries',
        author: 'Jane Smith',
        category: 'Technology',
        tags: [
            'relevance',
            'scoring',
            'function-score',
            'elasticsearch',
            'ranking'
        ],
        readTime: 18,
        featured: true,
        publishedAt: new Date('2024-04-10')
    },
    {
        title: 'ElasticSearch in Microservices Architecture',
        content: `Integrating ElasticSearch in a microservices environment presents unique challenges. This architecture guide covers patterns for search service isolation, data synchronization strategies, and handling eventual consistency.`,
        excerpt:
            'Patterns and practices for using ElasticSearch in microservices',
        author: 'James Miller',
        category: 'Architecture',
        tags: [
            'microservices',
            'architecture',
            'elasticsearch',
            'distributed',
            'services'
        ],
        readTime: 14,
        featured: false,
        publishedAt: new Date('2024-04-15')
    },
    {
        title: 'Handling Stop Words in ElasticSearch Search',
        content: `Stop words (common words like "the", "and", "is") present challenges for search relevance. This article explores when to remove stop words versus when to keep them, implementing language-specific stop word lists.`,
        excerpt: 'Strategies for managing stop words in ElasticSearch search',
        author: 'Maria Garcia',
        category: 'Technology',
        tags: [
            'stop-words',
            'elasticsearch',
            'text-analysis',
            'search-relevance'
        ],
        readTime: 9,
        featured: false,
        publishedAt: new Date('2024-04-20')
    },
    {
        title: 'ElasticSearch for Log Analytics: ELK Stack Implementation',
        content: `The ELK Stack (ElasticSearch, Logstash, Kibana) is the industry standard for log analytics. This tutorial covers setting up log ingestion pipelines, creating index templates, and building dashboards for system monitoring.`,
        excerpt:
            'Comprehensive guide to implementing log analytics with ELK Stack',
        author: 'David Park',
        category: 'DevOps',
        tags: ['elk-stack', 'logs', 'monitoring', 'elasticsearch', 'kibana'],
        readTime: 21,
        featured: true,
        publishedAt: new Date('2024-04-25')
    },
    {
        title: 'Search Query Optimization Techniques',
        content: `Slow search queries can ruin user experience. Learn optimization techniques including query rewriting, filter context usage, proper use of bool queries, and pagination strategies.`,
        excerpt: 'Techniques for optimizing ElasticSearch query performance',
        author: 'Robert Kim',
        category: 'Performance',
        tags: ['query-optimization', 'performance', 'elasticsearch', 'tuning'],
        readTime: 13,
        featured: false,
        publishedAt: new Date('2024-05-01')
    },
    {
        title: 'Implementing Personalized Search with ElasticSearch',
        content: `Personalized search tailors results to individual users based on their behavior, preferences, and history. Learn how to implement user profiling, collaborative filtering, and content-based recommendations.`,
        excerpt: 'Building personalized search experiences with ElasticSearch',
        author: 'Alex Johnson',
        category: 'Machine Learning',
        tags: [
            'personalization',
            'recommendations',
            'elasticsearch',
            'machine-learning'
        ],
        readTime: 17,
        featured: true,
        publishedAt: new Date('2024-05-05')
    },
    {
        title: 'Cross-field Search Strategies in ElasticSearch',
        content: `Searching across multiple fields with different relevance weights requires careful configuration. Learn different approaches: copy_to fields, multi_match queries, cross_fields query type, and custom all fields.`,
        excerpt: 'Strategies for effective cross-field search implementation',
        author: 'John Doe',
        category: 'Technology',
        tags: [
            'cross-field',
            'search',
            'elasticsearch',
            'multi-match',
            'relevance'
        ],
        readTime: 12,
        featured: false,
        publishedAt: new Date('2024-05-10')
    },
    {
        title: 'Building a Search-as-a-Service Platform',
        content: `Learn how to architect and build a scalable search-as-a-service platform using ElasticSearch. This guide covers multi-tenancy, API design, rate limiting, analytics, and monetization strategies.`,
        excerpt:
            'Architecting and building a scalable search-as-a-service platform',
        author: 'Michael Brown',
        category: 'Architecture',
        tags: ['saas', 'architecture', 'elasticsearch', 'multi-tenant', 'api'],
        readTime: 22,
        featured: true,
        publishedAt: new Date('2024-05-15')
    },
    {
        title: 'Natural Language Processing for Search Enhancement',
        content: `NLP techniques can significantly improve search quality. Learn how to implement entity recognition, sentiment analysis, and query understanding to create more intelligent search systems.`,
        excerpt: 'Using NLP techniques to enhance search capabilities',
        author: 'Sarah Chen',
        category: 'Machine Learning',
        tags: [
            'nlp',
            'natural-language-processing',
            'search',
            'ai',
            'elasticsearch'
        ],
        readTime: 19,
        featured: true,
        publishedAt: new Date('2024-05-20')
    },
    {
        title: 'Monitoring and Alerting for ElasticSearch Clusters',
        content: `Proactive monitoring is essential for production ElasticSearch clusters. Learn how to set up comprehensive monitoring with Prometheus and Grafana, configure alerts for critical metrics, and establish SLOs.`,
        excerpt:
            'Comprehensive monitoring and alerting strategies for ElasticSearch',
        author: 'David Wilson',
        category: 'DevOps',
        tags: [
            'monitoring',
            'alerting',
            'prometheus',
            'grafana',
            'elasticsearch'
        ],
        readTime: 14,
        featured: false,
        publishedAt: new Date('2024-05-25')
    },
    {
        title: 'ElasticSearch for Content Recommendation Systems',
        content: `Build content recommendation systems using ElasticSearch's more_like_this queries and custom scoring. Learn how to combine content-based filtering with collaborative filtering for hybrid recommendations.`,
        excerpt: 'Building content recommendation systems with ElasticSearch',
        author: 'Lisa Wang',
        category: 'Machine Learning',
        tags: [
            'recommendations',
            'content-based',
            'elasticsearch',
            'machine-learning'
        ],
        readTime: 18,
        featured: true,
        publishedAt: new Date('2024-06-01')
    },
    {
        title: 'Search Performance Benchmarking',
        content: `Learn how to properly benchmark search performance using tools like Rally, measure latency percentiles, and establish performance baselines for your ElasticSearch deployment.`,
        excerpt: 'Comprehensive guide to benchmarking search performance',
        author: 'Robert Kim',
        category: 'Performance',
        tags: [
            'benchmarking',
            'performance',
            'rally',
            'elasticsearch',
            'testing'
        ],
        readTime: 16,
        featured: false,
        publishedAt: new Date('2024-06-05')
    },
    {
        title: 'Implementing Federated Search with ElasticSearch',
        content: `Federated search allows searching across multiple data sources simultaneously. Learn how to implement federated search patterns using ElasticSearch's multi-index queries and result merging strategies.`,
        excerpt: 'Building federated search systems with ElasticSearch',
        author: 'James Miller',
        category: 'Architecture',
        tags: [
            'federated-search',
            'architecture',
            'elasticsearch',
            'multi-index'
        ],
        readTime: 20,
        featured: true,
        publishedAt: new Date('2024-06-10')
    },
    {
        title: 'Search Result Caching Strategies',
        content: `Caching search results can dramatically improve performance and reduce load on ElasticSearch clusters. Learn about different caching strategies, cache invalidation patterns, and when to use each approach.`,
        excerpt: 'Effective caching strategies for search results',
        author: 'Michael Chen',
        category: 'Performance',
        tags: [
            'caching',
            'performance',
            'elasticsearch',
            'redis',
            'optimization'
        ],
        readTime: 15,
        featured: false,
        publishedAt: new Date('2024-06-15')
    },
    {
        title: 'Building Voice Search with ElasticSearch',
        content: `Voice search requires different approaches than text search. Learn how to handle spoken queries, implement phonetic search, and optimize for voice-specific search patterns using ElasticSearch.`,
        excerpt: 'Implementing voice search capabilities with ElasticSearch',
        author: 'Maria Garcia',
        category: 'Technology',
        tags: ['voice-search', 'phonetic', 'elasticsearch', 'speech', 'nlp'],
        readTime: 17,
        featured: true,
        publishedAt: new Date('2024-06-20')
    },
    {
        title: 'ElasticSearch for Academic Research',
        content: `Academic research often involves searching through large volumes of scholarly articles and papers. Learn how to optimize ElasticSearch for academic use cases including citation analysis and literature review.`,
        excerpt:
            'Using ElasticSearch for academic research and literature review',
        author: 'Dr. Sarah Wilson',
        category: 'Research',
        tags: ['academic', 'research', 'elasticsearch', 'scholarly', 'papers'],
        readTime: 21,
        featured: false,
        publishedAt: new Date('2024-06-25')
    },
    {
        title: 'Search UX Best Practices',
        content: `Great search functionality requires great user experience. Learn UX best practices for search interfaces including autocomplete design, result presentation, filtering patterns, and error handling.`,
        excerpt: 'User experience best practices for search interfaces',
        author: 'Lisa Wang',
        category: 'Design',
        tags: ['ux', 'design', 'search', 'user-experience', 'ui'],
        readTime: 13,
        featured: false,
        publishedAt: new Date('2024-07-01')
    },
    {
        title: 'ElasticSearch for News and Media',
        content: `News and media organizations have unique search requirements including recency boosting, trending topics, and content categorization. Learn how to optimize ElasticSearch for media search.`,
        excerpt: 'Optimizing ElasticSearch for news and media search',
        author: 'David Park',
        category: 'Media',
        tags: ['news', 'media', 'elasticsearch', 'trending', 'recency'],
        readTime: 16,
        featured: true,
        publishedAt: new Date('2024-07-05')
    },
    {
        title: 'Implementing Search for Mobile Applications',
        content: `Mobile search has unique constraints including limited screen space, slower networks, and different user behaviors. Learn how to optimize ElasticSearch for mobile applications.`,
        excerpt: 'Optimizing search for mobile applications',
        author: 'Alex Johnson',
        category: 'Mobile Development',
        tags: ['mobile', 'elasticsearch', 'optimization', 'performance', 'app'],
        readTime: 14,
        featured: false,
        publishedAt: new Date('2024-07-10')
    },
    {
        title: 'Search Analytics for Business Intelligence',
        content: `Search analytics can provide valuable business insights. Learn how to analyze search queries, identify trends, measure search performance, and use search data for business decisions.`,
        excerpt: 'Using search analytics for business intelligence',
        author: 'Michael Brown',
        category: 'Business',
        tags: [
            'analytics',
            'business-intelligence',
            'elasticsearch',
            'metrics',
            'kpis'
        ],
        readTime: 18,
        featured: true,
        publishedAt: new Date('2024-07-15')
    },
    {
        title: 'ElasticSearch Cluster Management Best Practices',
        content: `Managing production ElasticSearch clusters requires careful planning and ongoing maintenance. Learn best practices for cluster sizing, node configuration, backup strategies, and disaster recovery.`,
        excerpt:
            'Best practices for managing production ElasticSearch clusters',
        author: 'Sarah Wilson',
        category: 'DevOps',
        tags: [
            'cluster',
            'management',
            'elasticsearch',
            'production',
            'operations'
        ],
        readTime: 20,
        featured: true,
        publishedAt: new Date('2024-07-20')
    },
    {
        title: 'Building Accessible Search Interfaces',
        content: `Accessibility is crucial for inclusive design. Learn how to build search interfaces that are accessible to users with disabilities, including screen reader compatibility and keyboard navigation.`,
        excerpt: 'Creating accessible search interfaces for all users',
        author: 'Jane Smith',
        category: 'Design',
        tags: ['accessibility', 'a11y', 'search', 'design', 'inclusive'],
        readTime: 12,
        featured: false,
        publishedAt: new Date('2024-07-25')
    },
    {
        title: 'ElasticSearch for Legal Document Search',
        content: `Legal document search has unique requirements including exact phrase matching, boolean logic, and citation search. Learn how to optimize ElasticSearch for legal research and document discovery.`,
        excerpt: 'Optimizing ElasticSearch for legal document search',
        author: 'James Miller',
        category: 'Legal',
        tags: ['legal', 'documents', 'elasticsearch', 'research', 'compliance'],
        readTime: 19,
        featured: true,
        publishedAt: new Date('2024-08-01')
    }
];

async function seedDatabase(): Promise<void> {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected');

        // Sync database
        await sequelize.sync({ force: true });
        console.log('✅ Database synchronized');

        console.log('🔄 Setting up Elasticsearch index...');
        try {
            const esClient =
                (elasticSearchService as any).client ||
                require('./config/elasticsearch').elasticsearchClient;

            // Delete existing index if any
            await esClient.indices.delete({
                index: 'articles',
                ignore_unavailable: true
            });
            console.log('🗑️ Cleaned up old index');

            const {
                articleIndexConfig
            } = require('./services/elasticsearch/ArticleIndex');

            // Create fresh index
            await esClient.indices.create(articleIndexConfig);

            // Wait for index to be ready
            await new Promise((resolve) => setTimeout(resolve, 3000));
        } catch (esError: any) {
            console.error(
                '⚠️ Elasticsearch setup error:',
                esError?.message || esError
            );
        }

        // Create sample articles
        for (const articleData of sampleArticles) {
            const article = await Article.create({
                ...articleData,
                status: 'published' as const
            });

            await elasticSearchService.indexArticle(article);
            console.log(`✅ Created article: ${article.title}`);
        }

        console.log('✅ Database seeded successfully');
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
}

async function main() {
    try {
        await seedDatabase();
    } catch (err) {
        console.error('❌ Seed failed', err);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
        await elasticSearchService.healthCheck();
        console.log('🔒 DB connection closed');

        try {
            await (elasticSearchService as any).close?.();
        } catch (_) {}

        console.log('🚀 Seed job finished');
    }
}

main();
