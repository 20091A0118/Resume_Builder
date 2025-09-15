import React, { Component } from 'react'
import { Navigate } from 'react-router-dom'
class Loginsuccess extends Component {
    constructor(props){
        super(props)
        this.state={
            islogged:true
        }
    }
    componentDidMount(){
      setInterval(()=>{
        this.setState({islogged:false})
      },2000)
    }
  render() {
    if(this.state.islogged){
    return (
      <div className='red'>
        <h1 className='ws'>Logged in successfully<br></br>
        Redirecting to Home page
        </h1>
      </div>
    )
    }
    return<Navigate to="/"/>
  }

}
export default Loginsuccess