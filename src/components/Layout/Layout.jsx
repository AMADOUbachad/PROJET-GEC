import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

const Layout = ({children, title, pageActive}) => {
    return (
        <div className='min-h-screen bg-gray-100'>
            <div className="flex h-screen">
                <Sidebar pageActive={pageActive} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Navbar title={title} />
                    <main className="flex-1 overflow-y-auto bg-transparent">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Layout
