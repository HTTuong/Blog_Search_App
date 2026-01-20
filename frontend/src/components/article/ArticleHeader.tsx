import React, { FC } from 'react'
import { Calendar, Clock, User, Tag, Share2, Check } from 'lucide-react'
import { format } from 'date-fns'
import { Article } from '~types/index'
import toast from 'react-hot-toast'

interface ArticleHeaderProps {
    currentArticle: Article | null
}

const ArticleHeader: FC<ArticleHeaderProps> = ({ currentArticle }) => {
    const [copied, setCopied] = React.useState<boolean>(false)

    const handleShare = async () => {
        const url = window.location.href

        if (navigator.share && currentArticle) {
            try {
                await navigator.share({
                    title: currentArticle.title,
                    text: currentArticle.excerpt,
                    url: url,
                })
            } catch (error) {
                console.log('Error sharing:', error)
            }
        } else {
            await navigator.clipboard.writeText(url)
            setCopied(true)
            toast.success('Link copied to clipboard!')
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className='mb-8'>
            <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-2'>
                    <span className='px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full'>
                        {currentArticle?.category}
                    </span>

                    {currentArticle?.featured && (
                        <span className='px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full'>
                            Featured
                        </span>
                    )}
                </div>

                <button
                    onClick={handleShare}
                    className='inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors'
                >
                    {copied ? (
                        <>
                            <Check className='w-4 h-4' />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Share2 className='w-4 h-4' />
                            Share
                        </>
                    )}
                </button>
            </div>

            <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
                {currentArticle?.title}
            </h1>

            {/* Metadata */}
            <div className='flex flex-wrap items-center gap-4 text-gray-600 mb-6'>
                <div className='flex items-center gap-2'>
                    <User className='w-5 h-5' />
                    <span className='font-medium'>{currentArticle?.author}</span>
                </div>

                <div className='flex items-center gap-2'>
                    <Calendar className='w-5 h-5' />
                    {currentArticle !== null && (
                        <time dateTime={currentArticle?.publishedAt}>
                            {format(new Date(currentArticle.publishedAt), 'MMMM d, yyyy')}
                        </time>
                    )}
                </div>

                <div className='flex items-center gap-2'>
                    <Clock className='w-5 h-5' />
                    <span>{currentArticle?.readTime} min read</span>
                </div>
            </div>

            {/* Tags */}
            <div className='flex flex-wrap gap-2 mb-8'>
                {currentArticle?.tags?.map((tag) => (
                    <span
                        key={tag}
                        className='inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg'
                    >
                        <Tag className='w-3 h-3' />
                        {tag}
                    </span>
                ))}
            </div>

            {/* Excerpt */}
            {currentArticle?.excerpt && (
                <div className='bg-blue-50 border-l-4 border-blue-500 pl-4 py-3 mb-8'>
                    <p className='text-gray-700 italic'>{currentArticle.excerpt}</p>
                </div>
            )}
        </div>
    )
}

export default ArticleHeader
