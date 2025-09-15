import React, { Component } from 'react'
import { Navigate } from 'react-router-dom'
class Signupsuccess extends Component {
    constructor(props){
        super(props)
        this.state={
            issigned:true
        }
    }
    componentDidMount(){
      setInterval(()=>{
        this.setState({issigned:false})
      },2000)
    }
  render() {
    if(this.state.issigned){
    return (
      <div className='red'>
        <h1 className='ws'>Signup successfully<br></br>
        Redirecting to Home page
        </h1>
      </div>
    )
    }
    return<Navigate to="/login"/>
  }

}
export default Signupsuccess