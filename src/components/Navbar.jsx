import React from 'react'
import {Link} from 'react-router-dom'
import { Sun } from 'lucide-react';
import { Moon } from 'lucide-react';
import { useContext } from 'react';
import UserContext from '../Context/UserContext';


const Navbar = () => {
    const {dark,toggleTheme}=useContext(UserContext)
  return (
    <div className='h-20 w-full flex justify-between items-center px-10'>
        <nav className='flex gap-10 text-2xl font-medium'>
            <Link to='/' className='cursor-pointer'>Home</Link>
            <Link to='/user' className='cursor-pointer'>User</Link>

        </nav>
        <div className='space-x-3'>
            <button className='cursor-pointer' 
            onClick={toggleTheme}
            >
                {dark  ?<Sun /> :<Moon />}
                </button>
        </div>
    </div>
  )
}

export default Navbar