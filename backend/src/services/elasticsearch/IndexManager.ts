import elasticsearchClient from '../../config/elasticsearch';
import { articleIndexConfig } from '../../services/elasticsearch/ArticleIndex';
import { INDEX_NAME } from '../../constants';

export class IndexManager {
    async setupIndex(): Promise<void> {
        try {
            const exists = await elasticsearchClient.indices.exists({
                index: INDEX_NAME
            });

            if (!exists) {
                await elasticsearchClient.indices.create(articleIndexConfig);
                console.log('✅ ElasticSearch index created');
            } else {
                console.log('ℹ️ ElasticSearch index already exists');
            }
        } catch (error) {
            console.error('❌ Error setting up ElasticSearch index:', error);
            throw error;
        }
    }

    async indexDocument(id: string, document: any): Promise<void> {
        try {
            await elasticsearchClient.index({
                index: INDEX_NAME,
                id,
                body: document,
                refresh: true
            });
            console.log(`✅ Document indexed: ${id}`);
        } catch (error) {
            console.error(`❌ Error indexing document ${id}:`, error);
            throw error;
        }
    }

    async deleteDocument(id: string): Promise<void> {
        try {
            await elasticsearchClient.delete({
                index: INDEX_NAME,
                id
            });
            console.log(`✅ Document deleted: ${id}`);
        } catch (error: unknown) {
            if ((error as any).meta?.statusCode !== 404) {
                console.error(`❌ Error deleting document ${id}:`, error);
                throw error;
            }
            console.log(`ℹ️ Document ${id} not found, skipping delete`);
        }
    }

    async documentExists(id: string): Promise<boolean> {
        try {
            const exists = await elasticsearchClient.exists({
                index: INDEX_NAME,
                id
            });
            return exists;
        } catch (error) {
            return false;
        }
    }
}
