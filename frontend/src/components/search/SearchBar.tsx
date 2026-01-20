import { useState, useEffect, useRef, ChangeEvent, FormEvent, FC } from 'react'
import { Search, X, Clock, TrendingUp } from 'lucide-react'
import useSearchStore from '~store/useSearchStore'
import useUIStore from '~store/useUIStore'

const SearchBar: FC = () => {
    const [localQuery, setLocalQuery] = useState<string>('')
    const [showSuggestions, setShowSuggestions] = useState<boolean>(false)
    const searchRef = useRef<HTMLDivElement>(null)

    const {
        searchQuery,
        setSearchQuery,
        performSearch,
        suggestions,
        fetchSuggestions,
        recentSearches,
    } = useSearchStore()

    const { showSearchHistory } = useUIStore()

    // Sync with global state
    useEffect(() => {
        setLocalQuery(searchQuery)
    }, [searchQuery])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSuggestions(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (localQuery.trim()) {
            setSearchQuery(localQuery.trim())
            performSearch()
            setShowSuggestions(false)
        }
    }

    const handleInputChange = (value: string) => {
        setLocalQuery(value)
        fetchSuggestions(value)
    }

    const handleSuggestionClick = (suggestion: string) => {
        setLocalQuery(suggestion)
        setSearchQuery(suggestion)
        performSearch()
        setShowSuggestions(false)
    }

    const handleRecentSearchClick = (query: string) => {
        setLocalQuery(query)
        setSearchQuery(query)
        performSearch()
        setShowSuggestions(false)
    }

    const clearSearch = () => {
        setLocalQuery('')
        setSearchQuery('')
        setShowSuggestions(false)
    }

    const hasContent = localQuery.trim().length > 0
    const hasSuggestions = suggestions.length > 0
    const hasRecentSearches = recentSearches.length > 0 && showSearchHistory

    return (
        <div ref={searchRef} className='relative w-full'>
            <form onSubmit={handleSubmit}>
                <div className='relative'>
                    <Search className='absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />

                    <input
                        type='text'
                        value={localQuery}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            handleInputChange(e.target.value)
                        }
                        onFocus={() => setShowSuggestions(true)}
                        placeholder='Search articles by title, content, or tags...'
                        className='w-full pl-12 pr-12 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm'
                        autoComplete='off'
                    />

                    {hasContent && (
                        <button
                            type='button'
                            onClick={clearSearch}
                            className='absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                        >
                            <X className='w-5 h-5' />
                        </button>
                    )}
                </div>

                {/* Suggestions and Recent Searches Dropdown */}
                {showSuggestions && (hasSuggestions || hasRecentSearches) && (
                    <div className='absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto'>
                        {/* Suggestions */}
                        {hasSuggestions && (
                            <div>
                                <div className='px-4 py-2 border-b border-gray-100 bg-gray-50'>
                                    <div className='flex items-center gap-2 text-sm font-medium text-gray-700'>
                                        <TrendingUp className='w-4 h-4' />
                                        Suggestions
                                    </div>
                                </div>
                                <div>
                                    {suggestions.map((suggestion: string, index: number) => (
                                        <button
                                            key={index}
                                            type='button'
                                            onClick={() => handleSuggestionClick(suggestion)}
                                            className='w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors'
                                        >
                                            <div className='flex items-center gap-3'>
                                                <Search className='w-4 h-4 text-gray-400' />
                                                <span className='text-gray-700'>{suggestion}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Recent Searches */}
                        {hasRecentSearches && (
                            <div>
                                <div className='px-4 py-2 border-b border-gray-100 bg-gray-50'>
                                    <div className='flex items-center justify-between'>
                                        <div className='flex items-center gap-2 text-sm font-medium text-gray-700'>
                                            <Clock className='w-4 h-4' />
                                            Recent Searches
                                        </div>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                useSearchStore.getState().clearRecentSearches()
                                            }
                                            className='text-xs text-blue-600 hover:text-blue-800'
                                        >
                                            Clear all
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    {recentSearches.slice(0, 5).map((search, index: number) => (
                                        <button
                                            key={index}
                                            type='button'
                                            onClick={() => handleRecentSearchClick(search.query)}
                                            className='w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors'
                                        >
                                            <div className='flex items-center justify-between'>
                                                <div className='flex items-center gap-3'>
                                                    <Clock className='w-4 h-4 text-gray-400' />
                                                    <span className='text-gray-700'>
                                                        {search.query}
                                                    </span>
                                                </div>
                                                <span className='text-xs text-gray-500'>
                                                    {new Date(
                                                        search.timestamp,
                                                    ).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Search Tips */}
                        <div className='px-4 py-3 border-t border-gray-100 bg-gray-50'>
                            <p className='text-xs text-gray-500'>
                                Press{' '}
                                <kbd className='px-1 py-0.5 bg-gray-200 rounded text-xs'>Enter</kbd>{' '}
                                to search
                            </p>
                        </div>
                    </div>
                )}
            </form>
        </div>
    )
}

export default SearchBar
