import { FilterOptions } from '~types/index'

// ElasticSearch-specific types
export interface ElasticSearchHit<T> {
    _id: string
    _source: T
    _score?: number
    highlight?: Record<string, string[]>
}

export interface ElasticSearchHits<T> {
    total: {
        value: number
    }
    hits: ElasticSearchHit<T>[]
}

export interface ElasticSearchResponse<T> {
    hits: ElasticSearchHits<T>
    aggregations?: Record<string, any>
    took?: number
}

export interface ElasticSearchAggregation {
    doc_count_error_upper_bound: number
    sum_other_doc_count: number
    buckets: Array<{
        key: string
        doc_count: number
    }>
}

// API Response wrappers
export interface SearchResponse {
    data: {
        articles: any[]
        total: number
        totalPages: number
    }
}

export interface FiltersResponse {
    data: FilterOptions
}

export interface SuggestionsResponse {
    data: string[]
}
