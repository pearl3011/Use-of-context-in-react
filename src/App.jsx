import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import {Route, Routes} from 'react-router-dom'
import User from './components/User.jsx'
import UserContext from './Context/UserContext.jsx'
import Home from './components/Home.jsx'

import './App.css'


const App = () => {
  const user= "pearl"
  const email ="fgjmhg@gmail.com"

  const[dark,setDark] = useState(()=>{
    return localStorage.getItem("theme")==="dark"
  })

  const toggleTheme = () => {
    setDark((prev)=>!prev)
  }
  return (
    <UserContext.Provider value={{user, email, dark, toggleTheme}}>
    <div className={`min-h-screen ${dark ? "bg-gray-950 text-white" : "bg-white text-gray-900"}`}>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/user' element={<User></User>} />

      </Routes>
      
    </div>
    </UserContext.Provider>
  )
}

export default App