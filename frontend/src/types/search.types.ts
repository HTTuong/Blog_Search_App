// Search-related types
export interface Filters {
    category: string
    author: string
    tags: string[]
    featured: boolean | null
    minReadTime: number | null
    dateFrom: string | null
}

export interface FilterOptionItem {
    key: string
    doc_count: number
}

export interface FilterOptions {
    categories: FilterOptionItem[]
    authors: FilterOptionItem[]
    tags: FilterOptionItem[]
}

export interface Pagination {
    page: number
    limit: number
    total: number
    totalPages: number
}

export interface RecentSearch {
    query: string
    timestamp: string
}

export interface SearchRequestParams {
    q: string
    page: number
    limit: number
    category?: string
    author?: string
    tags?: string | string[]
    featured?: boolean | null
    minReadTime?: number | null
    dateFrom?: string | null
}
