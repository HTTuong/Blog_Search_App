import { FC } from 'react'
import { Link } from 'react-router-dom'
import {
    Calendar,
    Clock,
    Tag,
    User,
    Star,
    TrendingUp,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { getRelevanceBadgeColor } from '~utils/search'
import { Article, Pagination } from '~types/index'

interface SearchResultsProps {
    results: Article[]
    pagination: Pagination
    onPageChange: (page: number) => void
}

const SearchResults: FC<SearchResultsProps> = ({ results, pagination, onPageChange }) => {
    const renderPagination = () => {
        const { page, totalPages } = pagination

        if (totalPages <= 1) return null

        const pages: JSX.Element[] = []
        const maxVisible = 5

        let start = Math.max(1, page - Math.floor(maxVisible / 2))
        const end = Math.min(totalPages, start + maxVisible - 1)

        if (end - start + 1 < maxVisible) {
            start = Math.max(1, end - maxVisible + 1)
        }

        for (let i = start; i <= end; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => onPageChange(i)}
                    className={`px-3 py-1 rounded transition-colors ${
                        i === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                    {i}
                </button>,
            )
        }

        return (
            <div className='flex items-center justify-center gap-2 mt-8'>
                <button
                    onClick={() => onPageChange(page - 1)}
                    disabled={page === 1}
                    className='px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1'
                >
                    <ChevronLeft className='w-4 h-4' />
                    Previous
                </button>

                {start > 1 && (
                    <>
                        <button
                            onClick={() => onPageChange(1)}
                            className='px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200'
                        >
                            1
                        </button>
                        {start > 2 && <span className='px-2'>...</span>}
                    </>
                )}

                {pages}

                {end < totalPages && (
                    <>
                        {end < totalPages - 1 && <span className='px-2'>...</span>}
                        <button
                            onClick={() => onPageChange(totalPages)}
                            className='px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200'
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                <button
                    onClick={() => onPageChange(page + 1)}
                    disabled={page === totalPages}
                    className='px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1'
                >
                    Next
                    <ChevronRight className='w-4 h-4' />
                </button>
            </div>
        )
    }

    return (
        <div>
            {/* Results list */}
            <div className='space-y-6'>
                {results.map((article) => (
                    <div
                        key={article.id}
                        className='bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-6 border border-gray-100'
                    >
                        <div className='flex flex-col md:flex-row md:items-start justify-between gap-4 mb-3'>
                            <Link to={`/article/${article.id}`} className='flex-1'>
                                <h3 className='text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2'>
                                    {article.title}
                                </h3>
                            </Link>

                            <div className='flex items-center gap-3'>
                                {article.featured && (
                                    <div className='inline-flex items-center gap-1 px-2 py-1 bg-yellow-50 text-yellow-700 text-xs font-medium rounded-full'>
                                        <Star className='w-3 h-3' />
                                        Featured
                                    </div>
                                )}

                                {article.score && (
                                    <div
                                        className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${getRelevanceBadgeColor(
                                            article.score,
                                        )}`}
                                    >
                                        <TrendingUp className='w-3 h-3' />
                                        {article.score.toFixed(1)}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Metadata */}
                        <div className='flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4'>
                            <div className='flex items-center gap-1'>
                                <User className='w-4 h-4' />
                                <span className='font-medium'>{article.author}</span>
                            </div>

                            <div className='flex items-center gap-1'>
                                <Calendar className='w-4 h-4' />
                                <time dateTime={article.publishedAt}>
                                    {formatDistanceToNow(new Date(article.publishedAt), {
                                        addSuffix: true,
                                    })}
                                </time>
                            </div>

                            <div className='flex items-center gap-1'>
                                <Clock className='w-4 h-4' />
                                <span>{article.readTime} min read</span>
                            </div>
                        </div>

                        {/* Category and tags */}
                        <div className='flex flex-wrap items-center gap-2 mb-4'>
                            <span className='px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full'>
                                {article.category}
                            </span>

                            {article.tags?.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className='px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full flex items-center gap-1'
                                >
                                    <Tag className='w-3 h-3' />
                                    {tag}
                                </span>
                            ))}

                            {article.tags && article.tags.length > 3 && (
                                <span className='px-2 py-1 text-xs text-gray-500'>
                                    +{article.tags.length - 3} more
                                </span>
                            )}
                        </div>

                        {/* Excerpt */}
                        <p className='text-gray-700 mb-4 line-clamp-3'>
                            {article.excerpt || article.content.substring(0, 250)}...
                        </p>

                        {/* Highlights */}
                        {article.highlight && (
                            <div className='border-l-4 border-blue-500 pl-4 mt-4'>
                                <p className='text-sm font-medium text-gray-700 mb-2'>
                                    Matches found:
                                </p>
                                <div className='space-y-2'>
                                    {article.highlight.title?.map((text, i) => (
                                        <div key={i} className='text-gray-600'>
                                            <span className='font-medium'>Title:</span>{' '}
                                            <span dangerouslySetInnerHTML={{ __html: text }} />
                                        </div>
                                    ))}

                                    {article.highlight.content?.map((text, i) => (
                                        <div key={i} className='text-gray-600 line-clamp-2'>
                                            <span dangerouslySetInnerHTML={{ __html: text }} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className='flex items-center justify-between mt-6'>
                            <Link
                                to={`/article/${article.id}`}
                                className='inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group'
                            >
                                Read full article
                                <ChevronRight className='w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform' />
                            </Link>

                            <span className='text-sm text-gray-500'>
                                {format(new Date(article.publishedAt), 'MMM d, yyyy')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {renderPagination()}

            {/* Results summary */}
            {results.length > 0 && (
                <div className='mt-6 pt-6 border-t border-gray-200 text-center text-gray-600 text-sm'>
                    Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                    {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                    {pagination.total} results
                    {pagination.totalPages > 1 &&
                        ` • Page ${pagination.page} of ${pagination.totalPages}`}
                </div>
            )}
        </div>
    )
}

export default SearchResults
