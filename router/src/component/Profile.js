import React from 'react'
import { useAuth } from './auth'
const Profile = () => {
    const auth=useAuth()
    const handlelogout=()=>{
        auth.logout()
    }
  return (
    <div><center>
      
        Welcome User
        <button onClick={handlelogout}>Logout</button>
        </center>
    </div>
  )
}

export default Profile