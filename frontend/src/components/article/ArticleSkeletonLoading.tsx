export default function ArticleSkeletonLoading() {
    return (
        <div className='max-w-4xl mx-auto'>
            <div className='animate-pulse space-y-6'>
                <div className='h-4 bg-gray-200 rounded w-24'></div>
                <div className='h-8 bg-gray-200 rounded w-3/4'></div>
                <div className='h-4 bg-gray-200 rounded w-1/2'></div>
                <div className='h-64 bg-gray-200 rounded'></div>
            </div>
        </div>
    )
}
