import { Client } from '@elastic/elasticsearch';
import dotenv from 'dotenv';
import {
    ELASTICSEARCH_URL,
    ELASTICSEARCH_PASSWORD,
    ELASTICSEARCH_USERNAME
} from '~root/constants';
dotenv.config();

export const elasticsearchClient = new Client({
    node: ELASTICSEARCH_URL,
    auth: {
        username: ELASTICSEARCH_USERNAME,
        password: ELASTICSEARCH_PASSWORD
    }
});

// Health check function
export const checkElasticsearchHealth = async (): Promise<boolean> => {
    try {
        await elasticsearchClient.ping();
        console.log('✅ Connected to ElasticSearch successfully');
        return true;
    } catch (error) {
        console.error('❌ ElasticSearch connection error:', error);
        return false;
    }
};

// checkElasticsearchHealth().catch(() => {
//     console.warn('⚠️ ElasticSearch initial ping failed');
// });

export default elasticsearchClient;
