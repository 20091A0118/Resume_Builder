import React from 'react'
import { useState } from 'react'
import { useAuth } from './auth'
import { useNavigate } from 'react-router-dom'
const Login = () => {
    const auth=useAuth()
    const navigate=useNavigate()
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [lis,setLis]=useState(true)
    const change=(event)=>{
        setEmail(event.target.value)
    }
    const change1=(event)=>{
      setPassword(event.target.value)
    }
    const handlelogin=(event)=>{
      console.log(auth.userlist)
      auth.userlist.map(x=> {
        if(x.email==email && x.password==password) {
          auth.login(email)
          navigate('/loginsuccess')
          setLis(true)

        }
        else {
          setLis(false)
        }
      })
      event.preventDefault() 
    }
  return (
    <div className='ter'><center>
      
      <form className='login-form' onSubmit={handlelogin}>
        <h1 >Login</h1>
        <label>Email-ID</label>
        <input type='email' value={email} onChange={change} required/>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <label >Password </label>
        <input  type='password' value={password} onChange={change1} required/>
        <br></br>
        <br></br>
        <br></br>
        
        <button  type='submit'>Login</button>
       
        <br></br>
        
        {! lis ? <p >Invalid User and password</p>:''}
        <h4>If you don't have account</h4>
        <a  href='/signup'>Signup</a>
        </form>
        </center>
    </div>
  )
}

export default Login