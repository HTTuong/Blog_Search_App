export const articleIndexConfig = {
    index: 'articles',
    body: {
        settings: {
            analysis: {
                analyzer: {
                    custom_analyzer: {
                        type: 'custom',
                        tokenizer: 'standard',
                        filter: [
                            'lowercase',
                            'asciifolding',
                            'stop',
                            'snowball',
                            'english_synonyms'
                        ]
                    },
                    autocomplete_analyzer: {
                        type: 'custom',
                        tokenizer: 'standard',
                        filter: [
                            'lowercase',
                            'asciifolding',
                            'autocomplete_filter'
                        ]
                    }
                },
                filter: {
                    autocomplete_filter: {
                        type: 'edge_ngram',
                        min_gram: 2,
                        max_gram: 20
                    },
                    english_synonyms: {
                        type: 'synonym',
                        synonyms: [
                            'elasticsearch, es, elastic search',
                            'javascript, js, ecmascript',
                            'typescript, ts',
                            'database, db, datastore',
                            'tutorial, guide, how-to'
                        ]
                    }
                }
            },
            number_of_shards: 1,
            number_of_replicas: 1,
            refresh_interval: '1s', // Control indexing performance
            max_result_window: 10000, // Allow deeper pagination
            max_ngram_diff: 10 // For ngram analyzers
        },
        mappings: {
            dynamic: 'strict', // Prevent unexpected fields
            properties: {
                id: { type: 'keyword' },
                title: {
                    type: 'text',
                    analyzer: 'custom_analyzer',
                    fields: {
                        keyword: { type: 'keyword' },
                        suggest: { type: 'completion' },
                        autocomplete: {
                            type: 'text',
                            analyzer: 'autocomplete_analyzer',
                            search_analyzer: 'custom_analyzer'
                        }
                    },
                    copy_to: 'search_all'
                },
                content: {
                    type: 'text',
                    analyzer: 'custom_analyzer',
                    term_vector: 'with_positions_offsets',
                    copy_to: 'search_all'
                },
                excerpt: { type: 'text', copy_to: 'search_all' },
                author: {
                    type: 'text',
                    fields: {
                        keyword: { type: 'keyword' }
                    },
                    copy_to: 'search_all'
                },
                category: {
                    type: 'text',
                    fields: {
                        keyword: { type: 'keyword' }
                    }
                },
                tags: {
                    type: 'keyword',
                    fields: {
                        text: {
                            type: 'text',
                            analyzer: 'custom_analyzer',
                            search_analyzer: 'custom_analyzer'
                        }
                    }
                },
                publishedAt: { type: 'date' },
                readTime: { type: 'integer' },
                featured: { type: 'boolean' },
                status: { type: 'keyword' }
            }
        }
    }
};
