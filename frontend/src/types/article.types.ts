// Article-related types
export interface Highlight {
    title?: string[]
    content?: string[]
}

export interface Article {
    id: string
    title: string
    author: string
    publishedAt: string // ISO date string
    readTime: number
    category: string
    tags?: string[]
    excerpt?: string
    content: string
    featured?: boolean
    score?: number // ElasticSearch relevance score
    highlight?: Highlight
}

export interface SimilarArticle {
    id: string
    title: string
    author: string
    readTime: number
    excerpt?: string
    content: string
    category: string
    score?: number
}

export interface ArticleResponse {
    data: Article
}
