import React, { Component } from 'react'

export class Data extends Component {
   
  render() {
    return (
      <div className='temp'>

        <label className='mnh'>Name :- </label>
        <input/><br></br>
        <label>Email :- </label>
        <input/><br></br>
        <label>Number :- </label>
        <input/><br></br>
        <label>Place :- </label>
        <input/>
        
        <hr className='line'></hr>
        <br></br>
        <label>Education Details</label>
        <textarea/>
        <hr></hr><br></br>
        <label>Skills</label>
        <textarea/>
        <hr></hr><br></br>
        <label>Projects</label>
        <textarea/>
        <hr></hr><br></br>
        <label>Certifications</label>
        <textarea/><hr></hr><br></br>
        <label>Declaration</label>
        <textarea/>

      </div>
    )
  }
}

export default Data
