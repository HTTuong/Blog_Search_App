import { FC } from 'react'
import useSearchStore from '~store/useSearchStore'

interface ActiveFilterBoxProps {
    onCategoryChange: (category: string) => void
    onAuthorChange: (author: string) => void
    onFeaturedChange: (value: boolean | null) => void
    onClearTag: (tag: string) => void
}

const ActiveFilterBox: FC<ActiveFilterBoxProps> = (props) => {
    const { onAuthorChange, onCategoryChange, onClearTag, onFeaturedChange } = props
    const { filters } = useSearchStore()

    return (
        <div className='mb-4 p-3 bg-blue-50 rounded-lg'>
            <div className='flex items-center justify-between mb-2'>
                <span className='text-sm font-medium text-blue-800'>Active Filters</span>
                <button
                    onClick={() => useSearchStore.getState().clearFilters()}
                    className='text-xs text-blue-600 hover:text-blue-800'
                >
                    Clear all
                </button>
            </div>
            <div className='flex flex-wrap gap-2'>
                {filters.category && (
                    <span className='inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full'>
                        Category: {filters.category}
                        <button onClick={() => onCategoryChange(filters.category)}>×</button>
                    </span>
                )}
                {filters.author && (
                    <span className='inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full'>
                        Author: {filters.author}
                        <button onClick={() => onAuthorChange(filters.author)}>×</button>
                    </span>
                )}
                {filters.tags?.map((tag) => (
                    <span
                        key={tag}
                        className='inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full'
                    >
                        {tag}
                        <button onClick={() => onClearTag(tag)}>×</button>
                    </span>
                ))}
                {filters.featured !== null && (
                    <span className='inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full'>
                        {filters.featured ? 'Featured' : 'Regular'}
                        <button onClick={() => onFeaturedChange(filters.featured)}>×</button>
                    </span>
                )}
            </div>
        </div>
    )
}

export default ActiveFilterBox
