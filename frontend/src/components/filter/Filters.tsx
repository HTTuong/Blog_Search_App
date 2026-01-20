import { FC, ChangeEvent } from 'react'
import { ChevronDown, ChevronUp, Star, Clock, Calendar } from 'lucide-react'
import useSearchStore from '~store/useSearchStore'
import { ExpandedFilterSections, FilterOptionItem } from '~types/index'
import ActiveFilterBox from '~components/filter/ActiveFilterBox'

interface FiltersProps {
    expandedSections: ExpandedFilterSections
    onToggleSection: (section: keyof ExpandedFilterSections) => void
}

const Filters: FC<FiltersProps> = ({ expandedSections, onToggleSection }) => {
    const { filters, filterOptions, updateSearch } = useSearchStore()

    const handleCategoryChange = (category: string) => {
        updateSearch({
            category: filters.category === category ? '' : category,
        })
    }

    const handleAuthorChange = (author: string) => {
        updateSearch({
            author: filters.author === author ? '' : author,
        })
    }

    const handleTagChange = (tag: string) => {
        const newTags = filters.tags?.includes(tag)
            ? filters.tags.filter((t) => t !== tag)
            : [...(filters.tags || []), tag]
        updateSearch({ tags: newTags })
    }

    const handleFeaturedChange = (value: boolean | null) => {
        updateSearch({ featured: value === filters.featured ? null : value })
    }

    const handleMinReadTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value ? parseInt(e.target.value) : null
        updateSearch({ minReadTime: value })
    }

    const handleDateFromChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value || null
        updateSearch({ dateFrom: value })
    }

    const clearTag = (tag: string) => {
        updateSearch({ tags: filters.tags?.filter((t) => t !== tag) || [] })
    }

    return (
        <div className='space-y-6'>
            {/* Active filters */}
            {(filters.category ||
                filters.author ||
                (filters.tags && filters.tags.length > 0) ||
                filters.featured !== null) && (
                <ActiveFilterBox
                    onAuthorChange={handleAuthorChange}
                    onCategoryChange={handleCategoryChange}
                    onClearTag={clearTag}
                    onFeaturedChange={handleFeaturedChange}
                />
            )}

            {/* Category filter */}
            <div className='border-b border-gray-200 pb-4'>
                <button
                    onClick={() => onToggleSection('category')}
                    className='flex items-center justify-between w-full text-left font-medium text-gray-900'
                >
                    <span>Category</span>
                    {expandedSections.category ? (
                        <ChevronUp className='w-4 h-4' />
                    ) : (
                        <ChevronDown className='w-4 h-4' />
                    )}
                </button>

                {expandedSections.category && (
                    <div className='mt-3 space-y-2'>
                        {(filterOptions.categories as unknown as FilterOptionItem[])?.map(
                            (cat: FilterOptionItem) => (
                                <button
                                    key={cat.key}
                                    onClick={() => handleCategoryChange(cat.key)}
                                    className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                                        filters.category === cat.key
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    <span className='flex justify-between'>
                                        <span>{cat.key}</span>
                                        <span className='text-gray-500'>{cat.doc_count}</span>
                                    </span>
                                </button>
                            ),
                        )}
                    </div>
                )}
            </div>

            {/* Author filter */}
            <div className='border-b border-gray-200 pb-4'>
                <button
                    onClick={() => onToggleSection('author')}
                    className='flex items-center justify-between w-full text-left font-medium text-gray-900'
                >
                    <span>Author</span>
                    {expandedSections.author ? (
                        <ChevronUp className='w-4 h-4' />
                    ) : (
                        <ChevronDown className='w-4 h-4' />
                    )}
                </button>

                {expandedSections.author && (
                    <div className='mt-3 space-y-2'>
                        {(filterOptions.authors as unknown as FilterOptionItem[])?.map(
                            (author: FilterOptionItem) => (
                                <button
                                    key={author.key}
                                    onClick={() => handleAuthorChange(author.key)}
                                    className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                                        filters.author === author.key
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    <span className='flex justify-between'>
                                        <span>{author.key}</span>
                                        <span className='text-gray-500'>{author.doc_count}</span>
                                    </span>
                                </button>
                            ),
                        )}
                    </div>
                )}
            </div>

            {/* Tags filter */}
            <div className='border-b border-gray-200 pb-4'>
                <button
                    onClick={() => onToggleSection('tags')}
                    className='flex items-center justify-between w-full text-left font-medium text-gray-900'
                >
                    <span>Tags</span>
                    {expandedSections.tags ? (
                        <ChevronUp className='w-4 h-4' />
                    ) : (
                        <ChevronDown className='w-4 h-4' />
                    )}
                </button>

                {expandedSections.tags && (
                    <div className='mt-3'>
                        <div className='flex flex-wrap gap-2'>
                            {(filterOptions.tags as unknown as FilterOptionItem[])?.map(
                                (tag: FilterOptionItem) => (
                                    <button
                                        key={tag.key}
                                        onClick={() => handleTagChange(tag.key)}
                                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                                            filters.tags?.includes(tag.key)
                                                ? 'bg-purple-100 text-purple-800 border border-purple-300'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {tag.key} ({tag.doc_count})
                                    </button>
                                ),
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Other filters */}
            <div>
                <button
                    onClick={() => onToggleSection('other')}
                    className='flex items-center justify-between w-full text-left font-medium text-gray-900'
                >
                    <span>Other Filters</span>
                    {expandedSections.other ? (
                        <ChevronUp className='w-4 h-4' />
                    ) : (
                        <ChevronDown className='w-4 h-4' />
                    )}
                </button>

                {expandedSections.other && (
                    <div className='mt-3 space-y-4'>
                        {/* Featured filter */}
                        <div>
                            <label
                                htmlFor='articleType'
                                className='block text-sm font-medium text-gray-700 mb-2'
                            >
                                <Star className='w-4 h-4 inline mr-1' />
                                Article Type
                            </label>
                            <div className='flex gap-2'>
                                {[
                                    { value: true, label: 'Featured', icon: Star },
                                    { value: false, label: 'Regular' },
                                ].map((option) => (
                                    <button
                                        key={option.label}
                                        onClick={() => handleFeaturedChange(option.value)}
                                        className={`px-4 py-2 rounded text-sm flex items-center gap-1 transition-colors ${
                                            filters.featured === option.value
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {option.icon && <option.icon className='w-4 h-4' />}
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Read time filter */}
                        <div>
                            <label
                                htmlFor='minReadTime'
                                className='block text-sm font-medium text-gray-700 mb-2'
                            >
                                <Clock className='w-4 h-4 inline mr-1' />
                                Minimum Read Time
                            </label>
                            <div className='flex items-center gap-2'>
                                <input
                                    type='range'
                                    min='1'
                                    max='60'
                                    value={filters.minReadTime || 5}
                                    onChange={handleMinReadTimeChange}
                                    className='flex-1'
                                />
                                <span className='text-sm text-gray-600 min-w-[3rem]'>
                                    {filters.minReadTime || 5} min
                                </span>
                            </div>
                        </div>

                        {/* Date filter */}
                        <div>
                            <label
                                htmlFor='dateFrom'
                                className='block text-sm font-medium text-gray-700 mb-2'
                            >
                                <Calendar className='w-4 h-4 inline mr-1' />
                                Published After
                            </label>
                            <input
                                name='dateFrom'
                                type='date'
                                value={filters.dateFrom || ''}
                                onChange={handleDateFromChange}
                                className='w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Filters
