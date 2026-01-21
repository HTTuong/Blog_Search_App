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
            dynamic: true, // Prevent unexpected fields
            properties: {
                id: { type: 'keyword' as const },
                title: {
                    type: 'text' as const,
                    analyzer: 'custom_analyzer',
                    fields: {
                        keyword: { type: 'keyword' as const },
                        suggest: { type: 'completion' as const },
                        autocomplete: {
                            type: 'text' as const,
                            analyzer: 'autocomplete_analyzer',
                            search_analyzer: 'custom_analyzer'
                        }
                    }
                },
                content: {
                    type: 'text' as const,
                    analyzer: 'custom_analyzer',
                    term_vector: 'with_positions_offsets'
                },
                excerpt: { type: 'text' as const },
                author: {
                    type: 'text' as const,
                    fields: {
                        keyword: { type: 'keyword' as const }
                    }
                },
                category: {
                    type: 'text' as const,
                    fields: {
                        keyword: { type: 'keyword' as const }
                    }
                },
                tags: {
                    type: 'keyword' as const,
                    fields: {
                        text: {
                            type: 'text' as const,
                            analyzer: 'custom_analyzer',
                            search_analyzer: 'custom_analyzer'
                        }
                    }
                },
                publishedAt: { type: 'date' as const },
                createdAt: { type: 'date' as const },
                updatedAt: { type: 'date' as const },
                readTime: { type: 'integer' as const },
                featured: { type: 'boolean' as const },
                status: { type: 'keyword' as const }
            }
        }
    }
};
