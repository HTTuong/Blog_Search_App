import { FC } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

const Navbar: FC = () => {
    return (
        <nav className='bg-white shadow-lg sticky top-0 z-50'>
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between h-16'>
                    {/* Logo */}
                    <Link to='/' className='flex items-center space-x-2'>
                        <div className='w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center'>
                            <BookOpen className='w-5 h-5 text-white' />
                        </div>
                        <span className='text-xl font-bold text-gray-900'>BlogSearch</span>
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
