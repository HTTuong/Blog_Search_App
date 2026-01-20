export const SERVER_PORT = Number(process.env.PORT || 8080);
export const FRONTEND_URL = process.env.FRONTEND_URL || '*';

// Database
export const DB_NAME = process.env.DB_NAME!;
export const DB_USER = process.env.DB_USER!;
export const DB_PASSWORD = process.env.DB_PASSWORD!;
export const DB_HOST = process.env.DB_HOST!;
export const DB_PORT = Number(process.env.DB_PORT || 5432);

// Elasticsearch
export const ELASTICSEARCH_URL = process.env.ELASTICSEARCH_URL!;
export const ELASTICSEARCH_USERNAME = process.env.ELASTICSEARCH_USERNAME!;
export const ELASTICSEARCH_PASSWORD = process.env.ELASTICSEARCH_PASSWORD!;
export const INDEX_NAME = process.env.ELASTICSEARCH_INDEX || 'articles';
