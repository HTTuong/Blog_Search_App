import { Filters } from '~types/index'

export const cleanSearchFilters = (filters: Filters): Partial<Filters> => {
    const cleaned: Partial<Filters> = {}

    // Only include non-empty values
    if (filters.category && filters.category.trim()) {
        cleaned.category = filters.category
    }

    if (filters.author && filters.author.trim()) {
        cleaned.author = filters.author
    }

    if (filters.tags && filters.tags.length > 0) {
        cleaned.tags = filters.tags.filter((tag) => tag && tag.trim())
    }

    // Only include featured if explicitly set
    if (filters.featured !== null && filters.featured !== undefined) {
        cleaned.featured = filters.featured
    }

    // Only include minReadTime if valid number
    if (filters.minReadTime && !isNaN(filters.minReadTime)) {
        cleaned.minReadTime = parseInt(filters.minReadTime.toString(), 10)
    }

    // Only include dateFrom if valid
    if (filters.dateFrom && filters.dateFrom !== 'null') {
        cleaned.dateFrom = filters.dateFrom
    }

    return cleaned
}

export const getRelevanceBadgeColor = (score: number): string => {
    if (score > 8) return 'bg-green-100 text-green-800'
    if (score > 5) return 'bg-blue-100 text-blue-800'
    if (score > 3) return 'bg-yellow-100 text-yellow-800'
    return 'bg-gray-100 text-gray-800'
}
