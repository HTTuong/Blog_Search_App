export interface ArticleAttributes {
    id: string;
    title: string;
    content: string;
    excerpt?: string | null;
    author: string;
    category: string;
    tags: string[];
    readTime: number;
    featured: boolean;
    status: 'draft' | 'published' | 'archived';
    publishedAt: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface SearchFilters {
    category?: string;
    author?: string;
    tags?: string[];
    featured?: boolean | null;
    minReadTime?: number | null;
    dateFrom?: string | null;
}

export interface SearchResult {
    total: number;
    articles: any[];
    aggregations?: any;
    page: number;
    limit: number;
    totalPages: number;
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface PaginationParams {
    page?: number;
    limit?: number;
}

export interface ElasticSearchDocument {
    id: string;
    title: string;
    content: string;
    excerpt?: string | null;
    author: string;
    category: string;
    tags: string[];
    readTime: number;
    featured: boolean;
    status: string;
    publishedAt: string;
    createdAt?: string;
    updatedAt?: string;
}

// Enhanced types for better TypeScript support
export interface HighlightResult {
    title?: string[];
    content?: string[];
    excerpt?: string[];
}

export interface SearchHit {
    _index: string;
    _id: string;
    _score: number;
    _source: ElasticSearchDocument;
    highlight?: HighlightResult;
}

export interface AggregationBucket {
    key: string;
    doc_count: number;
}

export interface AggregationsResult {
    categories?: { buckets: AggregationBucket[] };
    authors?: { buckets: AggregationBucket[] };
    tags?: { buckets: AggregationBucket[] };
}

// Type guard for SearchHit
export function isSearchHit(obj: any): obj is SearchHit {
    return obj && obj._source && typeof obj._score === 'number';
}
