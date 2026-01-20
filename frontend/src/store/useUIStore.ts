import { create } from 'zustand'
import { ExpandedFilterSections } from '~types/index'

export interface UIStore {
    showFiltersMobile: boolean
    showSearchHistory: boolean
    expandedFilterSections: ExpandedFilterSections
    toggleFiltersMobile: () => void
    toggleSearchHistory: () => void
    toggleFilterSection: (section: keyof ExpandedFilterSections) => void
}

const useUIStore = create<UIStore>((set) => ({
    // State
    showFiltersMobile: false,
    showSearchHistory: true,
    expandedFilterSections: {
        category: false,
        author: false,
        tags: false,
        other: false,
    },

    // Actions
    toggleFiltersMobile: () => set((state) => ({ showFiltersMobile: !state.showFiltersMobile })),

    toggleSearchHistory: () => set((state) => ({ showSearchHistory: !state.showSearchHistory })),

    toggleFilterSection: (section: keyof ExpandedFilterSections) =>
        set((state) => ({
            expandedFilterSections: {
                ...state.expandedFilterSections,
                [section]: !state.expandedFilterSections[section],
            },
        })),
}))

export default useUIStore
