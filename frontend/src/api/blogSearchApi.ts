import axios from 'axios'
import { Article, SimilarArticle, FilterOptions, SearchRequestParams } from '~types/index'
import { SERVER_API_URL } from '~root/constants/api'

const API_BASE = SERVER_API_URL

export interface SearchResponse {
    data: {
        articles: Article[]
        total: number
        totalPages: number
    }
}

export interface SuggestionsResponse {
    data: string[]
}

export interface ArticleResponse {
    data: Article
}

export interface SimilarArticlesResponse {
    data: SimilarArticle[]
}

export const blogSearchApi = {
    // Search articles
    search: async (params: SearchRequestParams): Promise<SearchResponse> => {
        const response = await axios.get(`${API_BASE}/search`, { params })
        return response.data
    },

    // Get search suggestions
    getSuggestions: async (query: string): Promise<SuggestionsResponse> => {
        const response = await axios.get(`${API_BASE}/search/suggestions`, {
            params: { q: query },
        })
        return response.data
    },

    // Get filter options (aggregations from ElasticSearch)
    getFilterOptions: async (): Promise<{ data: FilterOptions }> => {
        const response = await axios.get(`${API_BASE}/search/filters`)
        return response.data
    },

    // Get article detail
    getArticle: async (id: string): Promise<ArticleResponse> => {
        const response = await axios.get(`${API_BASE}/articles/${id}`)
        return response.data
    },

    // Get similar articles
    getSimilarArticles: async (id: string): Promise<SimilarArticlesResponse> => {
        const response = await axios.get(`${API_BASE}/articles/${id}/similar`)
        return response.data
    },
}
