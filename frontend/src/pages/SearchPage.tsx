import { useEffect, FC } from 'react'
import SearchBar from '~components/search/SearchBar'
import SearchResults from '~components/search/SearchResults'
import Filters from '~components/filter/Filters'
import { Search, Filter } from 'lucide-react'
import SearchInstruction from '~components/search/SearchInstruction'
import SearchNotFound from '~components/search/SearchNotFound'
import SearchLoading from '~components/search/SearchLoading'
import useSearchStore from '~store/useSearchStore'
import useUIStore from '~store/useUIStore'
import ActiveFilterTitle from '~components/filter/ActiveFilterTitle'

const SearchPage: FC = () => {
    const {
        searchResults,
        pagination,
        isLoading,
        isFetchingFilters,
        searchQuery,
        filters,
        setPage,
        fetchFilterOptions,
    } = useSearchStore()

    const { showFiltersMobile, toggleFiltersMobile, expandedFilterSections, toggleFilterSection } =
        useUIStore()

    // Fetch filter options on mount
    useEffect(() => {
        fetchFilterOptions()
    }, [fetchFilterOptions])

    const hasActiveFilters = Object.values(filters).some(
        (v) => (Array.isArray(v) && v.length > 0) || (!Array.isArray(v) && v !== null && v !== ''),
    )

    const hasSearchCriteria = searchQuery.trim() || hasActiveFilters

    const renderSearchContent = () => {
        if (isLoading) {
            return <SearchLoading />
        }

        if (!hasSearchCriteria) {
            return <SearchInstruction />
        }

        if (searchResults.length === 0) {
            return <SearchNotFound />
        }

        return (
            <SearchResults results={searchResults} pagination={pagination} onPageChange={setPage} />
        )
    }

    return (
        <div className='max-w-7xl mx-auto'>
            <div className='mb-8'>
                <h1 className='text-4xl font-bold text-gray-900 mb-4'>Blog Search</h1>
                <p className='text-gray-600'>
                    Search through our collection of articles with ElasticSearch-powered relevance
                </p>
            </div>

            <div className='mb-6'>
                <SearchBar />
            </div>

            <div className='flex flex-col lg:flex-row gap-6'>
                {/* Filters sidebar */}
                <div className={`lg:w-1/4 ${showFiltersMobile ? 'block' : 'hidden lg:block'}`}>
                    <div className='bg-white rounded-lg shadow p-6 sticky top-6'>
                        <ActiveFilterTitle hasActiveFilters={hasActiveFilters} />
                        <Filters
                            expandedSections={expandedFilterSections}
                            onToggleSection={toggleFilterSection}
                        />
                    </div>
                </div>

                {/* Search results */}
                <div className='lg:w-3/4'>
                    <div className='flex items-center justify-between mb-4'>
                        <div className='flex items-center gap-2'>
                            <Search className='w-5 h-5 text-gray-500' />
                            <span className='text-gray-700'>
                                {searchResults.length > 0
                                    ? `${pagination.total} results found`
                                    : 'No results'}
                            </span>

                            {isFetchingFilters && (
                                <span className='text-sm text-gray-500 animate-pulse'>
                                    Loading filters...
                                </span>
                            )}
                        </div>

                        {/* Mobile Filter */}
                        <button
                            onClick={toggleFiltersMobile}
                            className='lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200'
                        >
                            <Filter className='w-4 h-4' />
                            {showFiltersMobile ? 'Hide Filters' : 'Show Filters'}
                        </button>
                    </div>

                    {renderSearchContent()}
                </div>
            </div>
        </div>
    )
}

export default SearchPage
