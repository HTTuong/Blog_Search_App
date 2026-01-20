import { useEffect, FC } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import useSearchStore from '~store/useSearchStore'
import ArticleNotFound from '~components/article/ArticleNotFound'
import ArticleSkeletonLoading from '~components/article/ArticleSkeletonLoading'
import SimilarArticles from '~components/article/SimilarArticles'
import ArticleHeader from '~components/article/ArticleHeader'

const ArticleDetail: FC = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()

    const {
        currentArticle,
        similarArticles,
        isLoading,
        fetchArticleDetail,
        fetchSimilarArticles,
        clearArticleDetail,
    } = useSearchStore()

    useEffect(() => {
        if (id) {
            fetchArticleDetail(id)
            fetchSimilarArticles(id)
        }

        return () => {
            clearArticleDetail()
        }
    }, [id, fetchArticleDetail, fetchSimilarArticles, clearArticleDetail])

    const handleBack = () => {
        navigate(-1)
    }

    if (isLoading) {
        return <ArticleSkeletonLoading />
    }

    if (!currentArticle) {
        return <ArticleNotFound onBack={handleBack} />
    }

    return (
        <div className='max-w-4xl mx-auto'>
            {/* Back button */}
            <button
                onClick={handleBack}
                className='inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors group'
            >
                <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform' />
                Back to Search
            </button>

            {/* Article Header */}
            <ArticleHeader currentArticle={currentArticle} />

            {/* Article Content */}
            <div className='prose prose-lg max-w-none mb-12'>
                <div className='whitespace-pre-line text-gray-700 leading-relaxed'>
                    {currentArticle.content}
                </div>
            </div>

            {/* Similar Articles */}
            {similarArticles.length > 0 && <SimilarArticles similarArticles={similarArticles} />}

            {/* Back to top */}
            <div className='mt-12 pt-8 border-t border-gray-200 text-center'>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className='inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors'
                >
                    <ArrowLeft className='w-4 h-4 rotate-90' />
                    Back to top
                </button>
            </div>
        </div>
    )
}

export default ArticleDetail
