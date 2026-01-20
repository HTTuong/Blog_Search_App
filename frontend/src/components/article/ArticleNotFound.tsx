import { FC } from 'react'
import { ArrowLeft, BookOpen } from 'lucide-react'

interface ArticleNotFoundProps {
    onBack: () => void
}

const ArticleNotFound: FC<ArticleNotFoundProps> = ({ onBack }) => {
    return (
        <div className='max-w-4xl mx-auto text-center py-12'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4'>
                <BookOpen className='w-8 h-8 text-red-600' />
            </div>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>Article Not Found</h2>
            <p className='text-gray-600 mb-6'>{`The article you're looking for doesn't exist.`}</p>
            <button
                onClick={onBack}
                className='inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
            >
                <ArrowLeft className='w-4 h-4' />
                Back to Search
            </button>
        </div>
    )
}

export default ArticleNotFound
