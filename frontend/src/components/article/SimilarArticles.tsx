import { FC } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { SimilarArticle } from '~types/index'

interface SimilarArticlesProps {
    similarArticles: SimilarArticle[]
}

const SimilarArticles: FC<SimilarArticlesProps> = ({ similarArticles }) => {
    return (
        <div className='border-t border-gray-200 pt-8 mt-12'>
            <h2 className='text-2xl font-bold text-gray-900 mb-6'>Similar Articles</h2>
            <div className='grid md:grid-cols-2 gap-6'>
                {similarArticles.map((article) => (
                    <Link
                        key={article.id}
                        to={`/article/${article.id}`}
                        className='group block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all'
                    >
                        <h3 className='font-semibold text-gray-900 group-hover:text-blue-600 mb-2 line-clamp-2'>
                            {article.title}
                        </h3>
                        <div className='flex items-center gap-3 text-sm text-gray-600 mb-2'>
                            <span>{article.author}</span>
                            <span>•</span>
                            <span>{article.readTime} min read</span>
                        </div>
                        <p className='text-gray-600 text-sm line-clamp-2'>
                            {article.excerpt || article.content.substring(0, 120)}...
                        </p>
                        <div className='flex items-center gap-2 mt-3'>
                            <span className='text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded'>
                                {article.category}
                            </span>
                            <ExternalLink className='w-4 h-4 text-gray-400 ml-auto' />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SimilarArticles
