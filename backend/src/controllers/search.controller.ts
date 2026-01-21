import { Request, Response } from 'express';
import elasticSearchService from '../services/elasticsearch/SearchService';
import { ApiResponse } from '../types/index';

class SearchController {
    async search(req: Request, res: Response): Promise<Response<ApiResponse>> {
        try {
            const {
                q,
                category,
                author,
                tags,
                featured,
                minReadTime,
                dateFrom,
                page = '1',
                limit = '10'
            } = req.query;

            const filters = {
                ...(category && { category: category as string }),
                ...(author && { author: author as string }),
                ...(tags && { tags: tags as string[] }),
                ...(featured !== undefined && {
                    featured: featured === 'true'
                }),
                ...(minReadTime && {
                    minReadTime: parseInt(minReadTime as string)
                }),
                ...(dateFrom && { dateFrom: dateFrom as string })
            };

            const result = await elasticSearchService.searchArticles(
                q as string,
                filters,
                parseInt(page as string),
                parseInt(limit as string)
            );

            return res.json({
                success: true,
                data: result
            });
        } catch (error: unknown) {
            console.error('Search error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error performing search',
                error: (error as Error).message
            });
        }
    }

    async autocomplete(
        req: Request,
        res: Response
    ): Promise<Response<ApiResponse>> {
        try {
            const { q, field = 'title' } = req.query;

            if (!q || (q as string).length < 2) {
                return res.json({ success: true, data: [] });
            }

            const suggestions = await elasticSearchService.autocomplete(
                q as string,
                field as string
            );

            return res.json({
                success: true,
                data: suggestions
            });
        } catch (error: unknown) {
            console.error('Autocomplete error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error getting autocomplete suggestions'
            });
        }
    }

    async suggestions(
        req: Request,
        res: Response
    ): Promise<Response<ApiResponse>> {
        try {
            const { q } = req.query;

            if (!q || (q as string).length < 2) {
                return res.json({ success: true, data: [] });
            }

            const suggestions = await elasticSearchService.getSuggestions(
                q as string
            );

            return res.json({
                success: true,
                data: suggestions
            });
        } catch (error: unknown) {
            console.error('Suggestions error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error getting suggestions'
            });
        }
    }

    async moreLikeThis(
        req: Request,
        res: Response
    ): Promise<Response<ApiResponse>> {
        try {
            const { articleId } = req.params;
            const { limit = '5' } = req.query;

            const articles = await elasticSearchService.getMoreLikeThis(
                articleId as string,
                parseInt(limit as string)
            );

            return res.json({
                success: true,
                data: articles
            });
        } catch (error: unknown) {
            console.error('More Like This error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error getting similar articles'
            });
        }
    }

    async getFilters(
        req: Request,
        res: Response
    ): Promise<Response<ApiResponse>> {
        try {
            // Get distinct values for filters from ElasticSearch
            const result = await elasticSearchService.searchArticles(
                '',
                {},
                1,
                0
            );

            return res.json({
                success: true,
                data: {
                    categories: result.aggregations?.categories?.buckets || [],
                    authors: result.aggregations?.authors?.buckets || [],
                    tags: result.aggregations?.tags?.buckets || []
                }
            });
        } catch (error: unknown) {
            console.error('Get filters error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error getting filter options'
            });
        }
    }
}

export default new SearchController();
