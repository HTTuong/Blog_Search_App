import express from 'express';
import articleController from '../controllers/article.controller';
import searchController from '../controllers/search.controller';

const router = express.Router();

// Article CRUD routes
router.post('/articles', articleController.create);
router.get('/articles', articleController.getAll);
router.get('/articles/:id', articleController.getById);
router.put('/articles/:id', articleController.update);
router.delete('/articles/:id', articleController.delete);
router.post('/articles/sync', articleController.syncToElasticsearch);

// Search routes
router.get('/search', searchController.search);
router.get('/search/autocomplete', searchController.autocomplete);
router.get('/search/suggestions', searchController.suggestions);
router.get('/search/filters', searchController.getFilters);
router.get('/articles/:articleId/similar', searchController.moreLikeThis);

// Health check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

export default router;
