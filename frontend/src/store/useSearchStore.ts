import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { debounce } from 'lodash'
import toast from 'react-hot-toast'
import { blogSearchApi } from '~api/blogSearchApi'
import { cleanSearchFilters } from '~utils/search'
import { SEARCH_CONSTANTS } from '~constants/search'
import { DebouncedFunc } from 'lodash'
import {
    Article,
    SimilarArticle,
    RecentSearch,
    Filters,
    FilterOptions,
    Pagination,
} from '~types/index'

interface SearchStore {
    // State
    searchQuery: string
    filters: Filters
    searchResults: Article[]
    filterOptions: FilterOptions
    pagination: Pagination
    isLoading: boolean
    isFetchingFilters: boolean
    suggestions: string[]
    recentSearches: RecentSearch[]
    currentArticle: Article | null
    similarArticles: SimilarArticle[]

    // Actions
    setSearchQuery: (query: string) => void
    setFilters: (newFilters: Partial<Filters>) => void
    clearFilters: () => void
    setPage: (page: number) => void
    performSearch: DebouncedFunc<() => Promise<void>>
    updateSearch: (updates: Partial<Filters>) => void
    fetchFilterOptions: () => Promise<void>
    fetchSuggestions: DebouncedFunc<(query: string) => Promise<void>>
    addToRecentSearches: (query: string) => void
    clearRecentSearches: () => void
    fetchArticleDetail: (articleId: string) => Promise<void>
    fetchSimilarArticles: (articleId: string) => Promise<void>
    clearArticleDetail: () => void
    resetSearch: () => void
}

const useSearchStore = create<SearchStore>()(
    persist(
        (set, get) => {
            // Create debounced functions
            const debouncedPerformSearch = debounce(async () => {
                const { searchQuery, filters, pagination } = get()

                // Clean filters
                const cleanedFilters = cleanSearchFilters(filters)

                // Don't search if no criteria
                if (!searchQuery.trim() && Object.keys(cleanedFilters).length === 0) {
                    set({ searchResults: [] })
                    return
                }

                set({ isLoading: true })

                try {
                    // Prepare search params
                    const searchParams = {
                        q: searchQuery,
                        page: pagination.page,
                        limit: pagination.limit,
                        ...cleanedFilters,
                    }

                    // Use API layer
                    const response = await blogSearchApi.search(searchParams)
                    const { data } = response

                    set({
                        searchResults: data.articles || [],
                        pagination: {
                            ...pagination,
                            total: data.total || 0,
                            totalPages: data.totalPages || 1,
                        },
                        isLoading: false,
                    })

                    // Add to recent searches if we have results
                    if (searchQuery.trim() && data.articles?.length > 0) {
                        get().addToRecentSearches(searchQuery.trim())
                    }
                } catch (error) {
                    console.error('Search error:', error)
                    toast.error('Failed to perform search')
                    set({ isLoading: false, searchResults: [] })
                }
            }, SEARCH_CONSTANTS.SEARCH_DEBOUNCE_MS)

            const debouncedFetchSuggestions = debounce(async (query: string) => {
                if (!query || query.length < SEARCH_CONSTANTS.MIN_QUERY_LENGTH_FOR_SUGGESTIONS) {
                    set({ suggestions: [] })
                    return
                }

                try {
                    const response = await blogSearchApi.getSuggestions(query)
                    set({ suggestions: response.data || [] })
                } catch (error) {
                    console.error('Fetch suggestions error:', error)
                    set({ suggestions: [] })
                }
            }, SEARCH_CONSTANTS.SUGGESTIONS_DEBOUNCE_MS)

            return {
                // State
                searchQuery: '',
                filters: {
                    category: '',
                    author: '',
                    tags: [],
                    featured: null,
                    minReadTime: null,
                    dateFrom: null,
                },
                searchResults: [],
                filterOptions: {
                    categories: [],
                    authors: [],
                    tags: [],
                },
                pagination: {
                    page: SEARCH_CONSTANTS.DEFAULT_PAGE,
                    limit: SEARCH_CONSTANTS.DEFAULT_LIMIT,
                    total: 0,
                    totalPages: 1,
                },
                isLoading: false,
                isFetchingFilters: false,
                suggestions: [],
                recentSearches: [],
                currentArticle: null,
                similarArticles: [],

                // Actions - assign debounced functions
                performSearch: debouncedPerformSearch,
                fetchSuggestions: debouncedFetchSuggestions,

                setSearchQuery: (query: string) => {
                    set({ searchQuery: query })
                    setTimeout(() => get().performSearch(), 0)
                },

                setFilters: (newFilters: Partial<Filters>) => {
                    set((state) => ({
                        filters: { ...state.filters, ...newFilters },
                        pagination: {
                            ...state.pagination,
                            page: SEARCH_CONSTANTS.DEFAULT_PAGE,
                        },
                    }))
                    setTimeout(() => get().performSearch(), 0)
                },

                clearFilters: () => {
                    set({
                        filters: {
                            category: '',
                            author: '',
                            tags: [],
                            featured: null,
                            minReadTime: null,
                            dateFrom: null,
                        },
                        pagination: {
                            ...get().pagination,
                            page: SEARCH_CONSTANTS.DEFAULT_PAGE,
                        },
                    })
                    setTimeout(() => get().performSearch(), 0)
                },

                setPage: (page: number) => {
                    set((state) => ({
                        pagination: { ...state.pagination, page },
                    }))
                    setTimeout(() => get().performSearch(), 0)
                },

                updateSearch: (updates: Partial<Filters>) => {
                    set((state) => ({
                        filters: { ...state.filters, ...updates },
                        pagination: {
                            ...state.pagination,
                            page: SEARCH_CONSTANTS.DEFAULT_PAGE,
                        },
                    }))
                    setTimeout(() => get().performSearch(), 0)
                },

                fetchFilterOptions: async () => {
                    set({ isFetchingFilters: true })
                    try {
                        const response = await blogSearchApi.getFilterOptions()
                        const { data } = response
                        set({
                            filterOptions: {
                                categories: data.categories || [],
                                authors: data.authors || [],
                                tags: data.tags || [],
                            },
                            isFetchingFilters: false,
                        })
                    } catch (error) {
                        console.error('Fetch filters error:', error)
                        toast.error('Failed to load filter options')
                        set({ isFetchingFilters: false })
                    }
                },

                addToRecentSearches: (query: string) => {
                    set((state) => {
                        const newSearches = [
                            { query, timestamp: new Date().toISOString() },
                            ...state.recentSearches.filter((s) => s.query !== query),
                        ].slice(0, SEARCH_CONSTANTS.MAX_RECENT_SEARCHES)
                        return { recentSearches: newSearches }
                    })
                },

                clearRecentSearches: () => {
                    set({ recentSearches: [] })
                },

                fetchArticleDetail: async (articleId: string) => {
                    set({ isLoading: true })
                    try {
                        const response = await blogSearchApi.getArticle(articleId)
                        const { data } = response
                        set({ currentArticle: data, isLoading: false })
                    } catch (error) {
                        console.error('Fetch article error:', error)
                        toast.error('Failed to load article')
                        set({ isLoading: false })
                    }
                },

                fetchSimilarArticles: async (articleId: string) => {
                    try {
                        const response = await blogSearchApi.getSimilarArticles(articleId)
                        set({ similarArticles: response.data || [] })
                    } catch (error) {
                        console.error('Fetch similar articles error:', error)
                        set({ similarArticles: [] })
                    }
                },

                clearArticleDetail: () => {
                    set({ currentArticle: null, similarArticles: [] })
                },

                resetSearch: () => {
                    set({
                        searchQuery: '',
                        searchResults: [],
                        suggestions: [],
                        pagination: {
                            page: SEARCH_CONSTANTS.DEFAULT_PAGE,
                            limit: SEARCH_CONSTANTS.DEFAULT_LIMIT,
                            total: 0,
                            totalPages: 1,
                        },
                    })
                },
            }
        },
        {
            name: 'blog-search-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                recentSearches: state.recentSearches,
                filters: state.filters,
            }),
        },
    ),
)

export default useSearchStore
