import React, {useState} from "react";
import { useAuth } from "./auth";
import { useNavigate } from "react-router-dom";
const Signup =()=> {
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [firstName,setfirstName]=useState('')
    const [lastName,setlastName]=useState('')
    const [userBool,setUserBool]=useState('')
    const auth=useAuth()

    const Navigate=useNavigate()
    const handlesignup=(event)=> {
        const userTaken=auth.userlist.some(x=> x.email===email)
        if(userTaken){
            setUserBool(true)
        }
        else{
            auth.signup(email,password,firstName,lastName)
            Navigate('/signupsuccess')
        }
        
        event.preventDefault()
    }
    const change=(event)=>{
        setEmail(event.target.value)
    }
    const change1=(event)=>{
        setPassword(event.target.value)
    }
    return(
        <div className="signup">
            
            <form onSubmit={handlesignup} className="signup-form">
            <h1 className="signh"><b>SignUp</b></h1>
            <label className="signfname" >FirstName</label>
            <input className="fname" value={firstName} onChange={(e)=>{setfirstName(e.target.value)}} required/> <br></br>
            <br></br>
            <label className="signlname">LastName</label>
            <input className="lname" value={lastName} onChange={(e)=>{setlastName(e.target.value)}} required/> <br></br>
            <br></br>
            <label className="suser">Email</label>
            <input className="susern" type="email" value={email} onChange={change} required/>
            <br></br>
            <br></br>
            <label className="suserp">Password </label>
            <input className="suserpw" type="password" value={password} onChange={change1} required/>
            <br></br>
            {userBool?<p>Email is already Exists</p>:""}
            <br></br>
            <button className="signupb" type="submit">Signup</button>
            </form>
        </div>
    )

}
export default Signup
