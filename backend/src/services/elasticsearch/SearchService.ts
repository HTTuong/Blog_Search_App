import { estypes } from '@elastic/elasticsearch';
import type { SearchTotalHits } from '@elastic/elasticsearch/lib/api/types';
import Article from '../../models/Article';
import {
    SearchFilters,
    SearchResult,
    ElasticSearchDocument
} from '../../types/index';
import elasticsearchClient from '../../config/elasticsearch';
import { IndexManager } from '../../services/elasticsearch/IndexManager';
import { QueryBuilder } from '../../services/elasticsearch/QueryBuilder';
import { INDEX_NAME } from '../../constants';

export class ElasticSearchService {
    private indexManager: IndexManager;
    private indexName = INDEX_NAME;

    constructor() {
        this.indexManager = new IndexManager();
        this.initialize();
    }

    private async initialize(): Promise<void> {
        try {
            await this.indexManager.setupIndex();
        } catch (error) {
            console.error('Failed to initialize ElasticSearch service:', error);
        }
    }

    async indexArticle(article: Article): Promise<void> {
        try {
            const articleData = article.toJSON();

            const document: ElasticSearchDocument = {
                ...articleData,
                publishedAt: articleData.publishedAt
                    ? new Date(articleData.publishedAt).toISOString()
                    : new Date().toISOString(),
                createdAt: articleData.createdAt
                    ? new Date(articleData.createdAt).toISOString()
                    : new Date().toISOString(),
                updatedAt: articleData.updatedAt
                    ? new Date(articleData.updatedAt).toISOString()
                    : new Date().toISOString()
            };

            await this.indexManager.indexDocument(document.id, document);
        } catch (error) {
            console.error('❌ Error indexing article:', error);
            throw error;
        }
    }

    async deleteArticle(articleId: string): Promise<void> {
        try {
            await this.indexManager.deleteDocument(articleId);
        } catch (error) {
            console.error('❌ Error deleting article from index:', error);
            throw error;
        }
    }

    async updateArticle(article: Article): Promise<void> {
        try {
            // Check if document exists
            const exists = await this.indexManager.documentExists(article.id);
            if (exists) {
                await this.deleteArticle(article.id);
            }
            await this.indexArticle(article);
        } catch (error) {
            console.error('❌ Error updating article in index:', error);
            throw error;
        }
    }

    async searchArticles(
        query: string,
        filters: SearchFilters = {},
        page: number = 1,
        limit: number = 10
    ): Promise<SearchResult> {
        const from = (page - 1) * limit;

        try {
            console.log('🔍 Search parameters:', {
                query,
                filters,
                page,
                limit
            });

            const baseQuery = QueryBuilder.buildSearchQuery(query, filters);
            const body = {
                ...baseQuery,
                from,
                size: limit
            };

            console.log(
                '🔍 ElasticSearch query:',
                JSON.stringify(body.query, null, 2)
            );

            const result: estypes.SearchResponse<ElasticSearchDocument> =
                await elasticsearchClient.search({
                    index: this.indexName,
                    body
                });

            console.log(
                `✅ Search successful: ${result.hits.hits.length} results`
            );

            const totalHits = result.hits.total;
            const total =
                typeof totalHits === 'number'
                    ? totalHits
                    : (totalHits as SearchTotalHits)?.value || 0;

            return {
                total: total,
                articles: result.hits.hits.map((hit: any) => ({
                    ...hit._source,
                    highlight: hit.highlight,
                    score: hit._score
                })),
                aggregations: result.aggregations,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            };
        } catch (error) {
            console.error('❌ ElasticSearch search error:', error);
            throw error;
        }
    }

    async autocomplete(
        query: string,
        field: string = 'title'
    ): Promise<string[]> {
        try {
            const body = QueryBuilder.buildAutocompleteQuery(query, field);

            const result: estypes.SearchResponse<ElasticSearchDocument> =
                await elasticsearchClient.search({
                    index: this.indexName,
                    body
                });

            return result.hits.hits.map((hit: any) => hit._source[field]);
        } catch (error) {
            console.error('❌ Autocomplete error:', error);
            return [];
        }
    }

    async getSuggestions(query: string): Promise<string[]> {
        try {
            const body = QueryBuilder.buildSuggestionsQuery(query);

            const result: estypes.SearchResponse<ElasticSearchDocument> =
                await elasticsearchClient.search({
                    index: this.indexName,
                    body
                });

            if (!result.suggest?.title_suggest) {
                return [];
            }

            const titleSuggest = result.suggest.title_suggest[0];
            if (!titleSuggest?.options) {
                return [];
            }

            const options = Array.isArray(titleSuggest.options)
                ? titleSuggest.options
                : [titleSuggest.options];

            return options.map((opt: any) => opt.text);
        } catch (error) {
            console.error('❌ Suggestion error:', error);
            return [];
        }
    }

    async getMoreLikeThis(
        articleId: string,
        maxResults: number = 5
    ): Promise<any[]> {
        try {
            const body = QueryBuilder.buildMoreLikeThisQuery(
                articleId,
                maxResults
            );

            const result = await elasticsearchClient.search({
                index: this.indexName,
                body
            });

            return result.hits.hits
                .filter((hit: any) => hit._id !== articleId)
                .map((hit: any) => hit._source);
        } catch (error) {
            console.error('❌ More Like This error:', error);
            return [];
        }
    }

    // Health check method for monitoring
    async healthCheck(): Promise<boolean> {
        try {
            const health = await elasticsearchClient.cluster.health();
            return health.status === 'yellow' || health.status === 'green';
        } catch (error) {
            console.error('❌ ElasticSearch health check failed:', error);
            return false;
        }
    }
}

// Export singleton instance for backward compatibility
export const elasticSearchService = new ElasticSearchService();
export default elasticSearchService;
