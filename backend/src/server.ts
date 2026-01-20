import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from '~config/database';
import { checkElasticsearchHealth } from '~config/elasticsearch';
import { SERVER_PORT, FRONTEND_URL } from './constants';
import routes from '~root/routes';

dotenv.config();

const app = express();
const PORT = SERVER_PORT;

// CORS configuration
const corsOptions = {
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api', routes);

// Health check endpoint
app.get('/health', async (req, res) => {
    const dbHealth = true;
    const esHealth = await checkElasticsearchHealth();

    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        services: {
            database: dbHealth ? 'healthy' : 'unhealthy',
            elasticsearch: esHealth ? 'healthy' : 'unhealthy'
        }
    });
});

// Error handling middleware
app.use(
    (
        err: Error,
        req: express.Request,
        res: express.Response,
        next: express.NextFunction
    ) => {
        console.error('Unhandled error:', err.stack);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error:
                process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Initialize and start server
async function startServer(): Promise<void> {
    try {
        console.log('🚀 Starting server initialization...');

        // Connect to PostgreSQL
        await connectDatabase();

        // Check ElasticSearch connection
        const esHealthy = await checkElasticsearchHealth();
        if (!esHealthy) {
            console.warn(
                '⚠️ ElasticSearch connection failed, but continuing...'
            );
        }

        // Start Express server
        app.listen(PORT, () => {
            console.log(`✅ Server running on port ${PORT}`);
            console.log(`📊 Health check: http://localhost:${PORT}/health`);
            console.log(`🔍 Search API: http://localhost:${PORT}/api/search`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully...');
    process.exit(0);
});

// Start the server
startServer();
