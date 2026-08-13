import React, {useContext} from 'react'
import UserContext from '../Context/UserContext'

const User = () => {
    const {user,email}=useContext(UserContext)
  return (
    <div>
        <h1>Hii I am {user}</h1>
        <p>My email is : {email}</p>
    </div>
  )
}

export default User