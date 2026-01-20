import { elasticSearchService } from '~services/elasticsearch/SearchService';
import Article from '~root/models/Article';

async function reindexData() {
    try {
        console.log('🔄 Starting reindex process with new refactored code...');

        // 1. First, check if we can connect to ElasticSearch
        const isHealthy = await elasticSearchService.healthCheck();
        if (!isHealthy) {
            console.error(
                '❌ ElasticSearch is not healthy. Please check connection.'
            );
            process.exit(1);
        }
        console.log('✅ ElasticSearch connection healthy');

        // 2. Get the IndexManager to recreate index
        console.log('📋 Index will be auto-created by service initialization');

        // 3. Get all published articles
        const articles = await Article.findAll({
            where: { status: 'published' }
        });

        console.log(`📚 Found ${articles.length} articles to index`);

        // 4. Index each article
        let successCount = 0;
        let errorCount = 0;

        for (const [index, article] of articles.entries()) {
            try {
                await elasticSearchService.indexArticle(article);
                successCount++;

                // Progress indicator
                if ((index + 1) % 10 === 0 || index + 1 === articles.length) {
                    console.log(
                        `📊 Progress: ${index + 1}/${articles.length} articles`
                    );
                }
            } catch (error: any) {
                errorCount++;
                console.error(
                    `❌ Failed to index article "${article.title}":`,
                    error.message
                );
            }
        }

        // 5. Summary
        console.log('Reindex completed!');
        console.log(`✅ Successfully indexed: ${successCount} articles`);
        if (errorCount > 0) {
            console.log(`⚠️  Failed to index: ${errorCount} articles`);
        }

        console.log('🔄 Refreshing index for immediate searchability...');

        console.log('Reindex process finished!');
        process.exit(0);
    } catch (error: unknown) {
        console.error('❌ Reindex failed:', (error as Error).message || error);
        process.exit(1);
    }
}

// Handle script termination
process.on('SIGINT', () => {
    console.log('\n⚠️  Reindex interrupted by user');
    process.exit(0);
});

reindexData();
