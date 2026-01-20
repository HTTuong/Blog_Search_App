import { FC } from 'react'
import { Filter } from 'lucide-react'
import useSearchStore from '~store/useSearchStore'

interface ActiveFilterTitleProps {
    hasActiveFilters: boolean
}

const ActiveFilterTitle: FC<ActiveFilterTitleProps> = ({ hasActiveFilters }) => {
    const { clearFilters } = useSearchStore()

    return (
        <div className='flex items-center justify-between mb-6'>
            <div className='flex items-center gap-2'>
                <Filter className='w-5 h-5 text-gray-500' />
                <h2 className='text-lg font-semibold'>Filters</h2>
            </div>
            {hasActiveFilters && (
                <button
                    onClick={clearFilters}
                    className='text-sm text-blue-600 hover:text-blue-800'
                >
                    Clear all
                </button>
            )}
        </div>
    )
}

export default ActiveFilterTitle
