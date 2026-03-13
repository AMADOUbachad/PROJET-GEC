import React from 'react'
import { GoBell } from 'react-icons/go'

const Navbar = ({title}) => {
    return (
        <nav className='bg-gray-50 shadow-sm py-3 px-4'>
            <div className="flex justify-between items-center">
                <span className="text-gray-900 font-bold text-xl">{title}</span>
                <div className="flex items-center space-x-4">
                    <div className="dropdown dropdown-bottom dropdown-end">
                        <div tabIndex={0} role="button" className="text-black cursor-pointer">
                            <GoBell className='w-5 h-5' />
                        </div>
                        <ul tabIndex="-1" className="dropdown-content menu bg-white rounded-box z-1 w-52 p-2 shadow-sm text-gray-900 font-semibold text-md space-y-2">
                            <li>Notification 1</li>
                            <hr />
                            <li>Notification 2</li>
                            <hr />
                            <li>Notification 3</li>
                        </ul>
                    </div>
                    <div className="dropdown dropdown-bottom dropdown-end">
                        <div tabIndex={0} role="button" className="bg-black text-white rounded-full p-1 text-sm cursor-pointer">
                            BA
                        </div>
                        <ul tabIndex="-1" className="dropdown-content menu bg-white rounded-box z-1 w-52 p-2 shadow-sm text-gray-900 font-semibold text-md">
                            <li><a href='#'>Profil</a></li>
                            <hr />
                            <li><a href='#' className='text-red-500'>Déconnexion</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
