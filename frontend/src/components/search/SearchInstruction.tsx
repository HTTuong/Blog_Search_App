import { FC } from 'react'
import { Search } from 'lucide-react'

const SearchInstruction: FC = () => {
    return (
        <div className='bg-blue-50 border border-blue-200 rounded-lg p-8 text-center'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4'>
                <Search className='w-8 h-8 text-blue-600' />
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-2'>Start Searching</h3>
            <p className='text-gray-600 mb-6'>Enter keywords or use filters to find articles</p>
            <div className='flex flex-wrap justify-center gap-4'>
                <div className='text-left'>
                    <h4 className='font-medium text-gray-900 mb-2'>Try searching for:</h4>
                    <ul className='text-gray-600 space-y-1'>
                        <li>{`• "ElasticSearch tutorial"`}</li>
                        <li>{`• "React best practices"`}</li>
                        <li>{`• "Machine learning"`}</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default SearchInstruction
