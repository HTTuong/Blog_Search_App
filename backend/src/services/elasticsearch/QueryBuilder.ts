import { SearchFilters } from '~types/index';

export class QueryBuilder {
    static buildSearchQuery(query: string, filters: SearchFilters = {}): any {
        const body: any = {
            query: {
                bool: {
                    must: [],
                    filter: []
                }
            },
            highlight: {
                fields: {
                    title: { number_of_fragments: 0 },
                    content: { fragment_size: 150, number_of_fragments: 3 },
                    excerpt: { number_of_fragments: 0 }
                },
                pre_tags: ['<mark>'],
                post_tags: ['</mark>']
            },
            sort: [{ _score: { order: 'desc' } }],
            aggs: {
                categories: {
                    terms: { field: 'category.keyword', size: 10 }
                },
                authors: {
                    terms: { field: 'author.keyword', size: 10 }
                },
                tags: {
                    terms: { field: 'tags', size: 20 }
                }
            }
        };

        // Text search
        if (query && query.trim()) {
            const searchQuery = query.trim().toLowerCase();
            const isShortQuery = searchQuery.length <= 3;

            body.query.bool.must.push({
                bool: {
                    should: [
                        // 1. EXACT TITLE PHRASE MATCH
                        {
                            match_phrase: {
                                title: {
                                    query: searchQuery,
                                    slop: 0, // No word reordering
                                    boost: 12 // Very high boost for exact title
                                }
                            }
                        },
                        // 2. PHRASE MATCHING (exact/partial PHRASES)
                        {
                            multi_match: {
                                query: searchQuery,
                                fields: [
                                    'title^4',
                                    'content^2',
                                    'search_all^1.5'
                                ],
                                type: 'phrase_prefix' as const,
                                slop: 5,
                                boost: isShortQuery ? 3 : 1
                            }
                        },
                        // 3. GENERAL SEARCH (all fields)
                        {
                            multi_match: {
                                query: searchQuery,
                                fields: [
                                    'title^3',
                                    'tags.text^3.5',
                                    'content^2',
                                    'excerpt^1.5',
                                    'search_all^1',
                                    'author^1',
                                    'category^1'
                                ],
                                type: 'best_fields' as const,
                                operator: 'or' as const,
                                fuzziness: 'AUTO' as const,
                                prefix_length: 1,
                                boost: 2
                            }
                        },
                        // 4. AUTOCOMPLETE MATCHING (fast partial WORD matching)
                        {
                            multi_match: {
                                query: searchQuery,
                                fields: [
                                    'title.autocomplete^1.5',
                                    'search_all.autocomplete^1'
                                ],
                                type: 'phrase_prefix',
                                boost: 1
                            }
                        }
                    ],
                    minimum_should_match: 1
                }
            });
        } else {
            body.query.bool.must.push({ match_all: {} });
        }

        // Apply filters
        if (
            filters.category &&
            filters.category !== '' &&
            filters.category !== 'null'
        ) {
            body.query.bool.filter.push({
                term: { 'category.keyword': filters.category.trim() }
            });
        }

        if (
            filters.author &&
            filters.author !== '' &&
            filters.author !== 'null'
        ) {
            body.query.bool.filter.push({
                term: { 'author.keyword': filters.author.trim() }
            });
        }

        if (filters.tags && filters.tags.length > 0) {
            const validTags = filters.tags.filter(
                (tag) => tag && tag !== '' && tag !== 'null'
            );

            validTags.forEach((tag) => {
                body.query.bool.filter.push({
                    term: { tags: tag }
                });
            });
        }

        if (filters.featured !== undefined && filters.featured !== null) {
            const featuredBool = filters.featured === true;
            body.query.bool.filter.push({
                term: { featured: featuredBool }
            });
        }

        if (
            filters.minReadTime &&
            !isNaN(filters.minReadTime) &&
            filters.minReadTime !== null
        ) {
            const minReadTime = parseInt(filters.minReadTime.toString());
            if (!isNaN(minReadTime) && minReadTime > 0) {
                body.query.bool.filter.push({
                    range: { readTime: { gte: minReadTime } }
                });
            }
        }

        if (filters.dateFrom && filters.dateFrom !== 'null') {
            try {
                const date = new Date(filters.dateFrom);
                if (!isNaN(date.getTime())) {
                    body.query.bool.filter.push({
                        range: { publishedAt: { gte: date.toISOString() } }
                    });
                }
            } catch (error) {
                console.log('⚠️ Invalid date format:', filters.dateFrom);
            }
        }

        // Always filter by published status
        body.query.bool.filter.push({ term: { status: 'published' } });

        // Function scoring query
        body.query = {
            function_score: {
                query: body.query,
                functions: [
                    {
                        filter: { term: { featured: true } },
                        weight: 2.0 // Simple 2× boost for featured
                    }
                ],
                score_mode: 'sum',
                boost_mode: 'multiply'
            }
        };

        return body;
    }

    static buildAutocompleteQuery(query: string, field: string = 'title') {
        return {
            size: 5,
            query: {
                match_phrase_prefix: {
                    [field]: {
                        query: query,
                        max_expansions: 10
                    }
                }
            }
        };
    }

    static buildSuggestionsQuery(query: string) {
        return {
            suggest: {
                title_suggest: {
                    prefix: query,
                    completion: {
                        field: 'title.suggest',
                        fuzzy: {
                            fuzziness: 1
                        }
                    }
                }
            }
        };
    }

    static buildMoreLikeThisQuery(articleId: string, maxResults: number = 5) {
        return {
            size: maxResults,
            query: {
                more_like_this: {
                    fields: ['title', 'content', 'tags.text'],
                    like: [{ _id: articleId }],
                    min_term_freq: 1,
                    max_query_terms: 12,
                    min_doc_freq: 1
                }
            }
        };
    }
}
