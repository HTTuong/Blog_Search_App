import { Request, Response } from 'express';
import Article from '../models/Article';
import elasticSearchService from '../services/elasticsearch/SearchService';
import {
    ArticleAttributes,
    ApiResponse,
    PaginationParams
} from '../types/index';

class ArticleController {
    async create(req: Request, res: Response): Promise<void> {
        try {
            const article = await Article.create(req.body as ArticleAttributes);

            // Index in ElasticSearch
            await elasticSearchService.indexArticle(article);

            const response: ApiResponse<Article> = {
                success: true,
                data: article
            };

            res.status(201).json(response);
        } catch (error) {
            console.error('Create article error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error creating article',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(400).json(response);
        }
    }

    async update(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const article = await Article.findByPk(
                typeof id === 'string' ? id : id[0]
            );

            if (!article) {
                const response: ApiResponse = {
                    success: false,
                    message: 'Article not found'
                };

                res.status(404).json(response);
                return;
            }

            await article.update(req.body);

            // Update ElasticSearch index
            await elasticSearchService.updateArticle(article);

            const response: ApiResponse<Article> = {
                success: true,
                data: article
            };

            res.json(response);
        } catch (error) {
            console.error('Update article error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error updating article',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(400).json(response);
        }
    }

    async delete(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const article = await Article.findByPk(
                typeof id === 'string' ? id : id[0]
            );

            if (!article) {
                const response: ApiResponse = {
                    success: false,
                    message: 'Article not found'
                };

                res.status(404).json(response);
                return;
            }

            await article.destroy();

            // Remove from ElasticSearch index
            await elasticSearchService.deleteArticle(
                typeof id === 'string' ? id : id[0]
            );

            const response: ApiResponse = {
                success: true,
                message: 'Article deleted successfully'
            };

            res.json(response);
        } catch (error) {
            console.error('Delete article error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error deleting article',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(500).json(response);
        }
    }

    async getById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const article = await Article.findByPk(
                typeof id === 'string' ? id : id[0]
            );

            if (!article) {
                const response: ApiResponse = {
                    success: false,
                    message: 'Article not found'
                };

                res.status(404).json(response);
                return;
            }

            const response: ApiResponse<Article> = {
                success: true,
                data: article
            };

            res.json(response);
        } catch (error) {
            console.error('Get article error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error getting article',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(500).json(response);
        }
    }

    async getAll(req: Request, res: Response): Promise<void> {
        try {
            const { page = '1', limit = '10' } =
                req.query as unknown as PaginationParams;
            const pageNum = parseInt(page as string, 10);
            const limitNum = parseInt(limit as string, 10);
            const offset = (pageNum - 1) * limitNum;

            const { count, rows } = await Article.findAndCountAll({
                where: { status: 'published' },
                order: [['publishedAt', 'DESC']],
                limit: limitNum,
                offset: offset
            });

            const response: ApiResponse<Article[]> & {
                total: number;
                page: number;
                totalPages: number;
            } = {
                success: true,
                data: rows,
                total: count,
                page: pageNum,
                totalPages: Math.ceil(count / limitNum)
            };

            res.json(response);
        } catch (error) {
            console.error('Get all articles error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error getting articles',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(500).json(response);
        }
    }

    async syncToElasticsearch(req: Request, res: Response): Promise<void> {
        try {
            const articles = await Article.findAll({
                where: { status: 'published' }
            });

            for (const article of articles) {
                await elasticSearchService.indexArticle(article);
            }

            const response: ApiResponse<{ message: string }> = {
                success: true,
                data: {
                    message: `Synced ${articles.length} articles to ElasticSearch`
                }
            };

            res.json(response);
        } catch (error) {
            console.error('Sync error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error syncing to ElasticSearch',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(500).json(response);
        }
    }

    async search(req: Request, res: Response): Promise<void> {
        try {
            const { query, page = '1', limit = '10', ...filters } = req.query;
            const pageNum = parseInt(page as string, 10);
            const limitNum = parseInt(limit as string, 10);

            if (!query) {
                const response: ApiResponse = {
                    success: false,
                    message: 'Search query is required'
                };
                res.status(400).json(response);
                return;
            }

            const searchResults = await elasticSearchService.searchArticles(
                query as string,
                filters as Record<string, any>,
                pageNum,
                limitNum
            );

            const response: ApiResponse = {
                success: true,
                data: searchResults
            };

            res.json(response);
        } catch (error) {
            console.error('Search error:', error);

            const response: ApiResponse = {
                success: false,
                message: 'Error searching articles',
                error: error instanceof Error ? error.message : 'Unknown error'
            };

            res.status(500).json(response);
        }
    }
}

export default new ArticleController();
