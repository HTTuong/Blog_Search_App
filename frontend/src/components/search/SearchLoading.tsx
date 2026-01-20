import { FC } from 'react'
import { RefreshCw } from 'lucide-react'

const SearchLoading: FC = () => {
    return (
        <div className='flex flex-col items-center justify-center h-64'>
            <RefreshCw className='w-12 h-12 animate-spin text-blue-600 mb-4' />
            <p className='text-gray-600'>Searching articles...</p>
        </div>
    )
}

export default SearchLoading
