import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Providers, Navbar } from '~components/layout'
import SearchPage from '~pages/SearchPage'
import ArticleDetailPage from '~pages/ArticleDetailPage'

const App: React.FC = () => {
    return (
        <Providers>
            <Router>
                <div className='min-h-screen bg-gray-50'>
                    <Navbar />
                    <div className='container mx-auto px-4 py-8'>
                        <Routes>
                            <Route path='/' element={<SearchPage />} />
                            <Route path='/article/:id' element={<ArticleDetailPage />} />
                        </Routes>
                    </div>
                </div>
            </Router>
        </Providers>
    )
}

export default App
