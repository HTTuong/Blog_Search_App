import { FC } from 'react'
import { AlertCircle } from 'lucide-react'
import useSearchStore from '~store/useSearchStore'

const SearchNotFound: FC = () => {
    const { clearFilters } = useSearchStore()

    return (
        <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4'>
                <AlertCircle className='w-8 h-8 text-yellow-600' />
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-2'>No results found</h3>
            <p className='text-gray-600 mb-4'>Try different search terms or adjust your filters</p>
            <div className='flex justify-center gap-3'>
                <button
                    onClick={clearFilters}
                    className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'
                >
                    Clear All Filters
                </button>
            </div>
        </div>
    )
}

export default SearchNotFound
