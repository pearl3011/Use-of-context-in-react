import React, { useContext } from 'react'
import { EyeOff, Eye } from 'lucide-react';
import UserContext from '../Context/UserContext';
import { useState } from 'react';


const Home = () => {
    const {dark,toggleTheme}=useContext(UserContext)

    const[showPassword, setShowPassword]=useState(false)
    
  return (
    <div className={`flex justify-center items-center h-[89vh] overflow-y-hidden space-x-2`}>
        <input type={showPassword ? "text" : "password"} name='' id='' placeholder='*********' className={`shadow-lg rounded-sm border-slate-500 w-70 h-10 text-center text-xl focus:outline-2 outline-slate-900'  ${dark ?  "text-white shadow-gray-600" : "bg-blue-200 text-black"}`}/>
        <div className='absolute ml-55 cursor-pointer'>

            <button onClick={()=>setShowPassword(!showPassword)}>
              {
                showPassword ? <EyeOff/> : <Eye/>
              }

            </button>

        </div>
    </div>
  )
}

export default Home