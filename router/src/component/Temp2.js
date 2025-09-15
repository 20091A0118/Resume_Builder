import React, { Component } from 'react'
import  html2pdf  from 'html2pdf.js'
export class Temp2 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        name:"",
        
        no:"",
        email:"",
        place:"",
        education1:"",
        institute1:"",
        skill1:"",
        skill2:"",
        skill3:"",
        project1:"",
        project1d:"",
        project2:"",
        project2d:""
      }
    }
    download=()=>{
        const content=document.getElementById('temp2')
        html2pdf().from(content).save('Resume2.pdf')
      }
  render() {
    return (
        <div>
      <div className='both'>
        <div>
        <>
        
        <form className='fake'>
            <label>Name</label>
            <input value={this.state.name} onChange={(e)=>{this.setState({name:e.target.value})}}/><br></br><br></br>
            <label>Mobile</label>
            <input value={this.state.no} onChange={(e)=>{this.setState({no:e.target.value})}}/><br></br><br></br>
            <label>Email</label>
            <input value={this.state.email} onChange={(e)=>{this.setState({email:e.target.value})}}/><br></br><br></br>
            <label>Place</label>
            <input value={this.state.place} onChange={(e)=>{this.setState({place:e.target.value})}}/><br></br><br></br>
            <hr></hr>
            <br></br>
            <label>Education Details-1 </label>
            <label>Course</label>
        <textarea value={this.state.education1} onChange={(e)=>{this.setState({education1:e.target.value})}}/><br></br>
        <label>College</label>
        <textarea value={this.state.institute1} onChange={(e)=>{this.setState({institute1:e.target.value})}}/>
        <br></br>
        {/* <label>Education Details-2</label>
        <textarea value={this.state.education2} onChange={(e)=>{this.setState({education2:e.target.value})}}/><br></br>
        <textarea value={this.state.institute2} onChange={(e)=>{this.setState({institute2:e.target.value})}}/>
        <br></br>
        <label>Education Details-3</label>
        <textarea value={this.state.education3} onChange={(e)=>{this.setState({education3:e.target.value})}}/><br></br>
        <textarea value={this.state.institute3} onChange={(e)=>{this.setState({institute3:e.target.value})}}/>
        <hr></hr><br></br> */}
        <label>Skills </label>
        <label>Technical</label>
        <input value={this.state.skill1} onChange={(e)=>{this.setState({skill1:e.target.value})}}/><br></br>
        <label>SoftSkills</label>
        <input value={this.state.skill2} onChange={(e)=>{this.setState({skill2:e.target.value})}}/><br></br>
        <label>Others</label>
        <input value={this.state.skill3} onChange={(e)=>{this.setState({skill3:e.target.value})}}/>
        <hr></hr><br></br>
        <label>Project-1</label>
        <textarea value={this.state.project1} onChange={(e)=>{this.setState({project1:e.target.value})}}/>
        <textarea value={this.state.project1d} onChange={(e)=>{this.setState({project1d:e.target.value})}}/><br></br>
        <label>Project-2</label>
        <textarea value={this.state.project2} onChange={(e)=>{this.setState({project2:e.target.value})}}/>
        <textarea value={this.state.project2d} onChange={(e)=>{this.setState({project2d:e.target.value})}}/><br></br>
       
        </form>
        </>
        </div>
        <div id='temp2' className='Temp2'>
        <body>
    <div class="container">
        <header>
            <h1>{this.state.name}</h1>
            
        </header>
        <br></br>
        <br></br>
        <br></br>
        <section class="contact">
            <h2>Contact Information</h2>
            <p>Email: {this.state.email}</p>
            <p>Phone: {this.state.no}</p>
            <p>Address: {this.state.place}</p>
        </section>
        <section class="education">
            <h2>Education</h2>
            <div class="education-item">
                <h3>{this.state.institute1}</h3>
                <p>{this.state.education1}</p>
                
            </div>
        </section>
        <section class="skills">
            <h2>Skills</h2>
            <ul>
                <li>Technical:{this.state.skill1}</li>
                <li>SoftSkills:{this.state.skill2}</li>
                <li>Others:{this.state.skill3}</li>
                
            </ul>
        </section>
        <section class="projects">
            <h2>Projects</h2>
            <div class="project-item">
                <h3>1:{this.state.project1}</h3>
                <p>{this.state.project1d}</p>
                
            </div>
            <div class="project-item">
            <h3>2:{this.state.project2}</h3>
                <p>{this.state.project2d}</p>
            </div>
        </section>
    </div>
</body>
        </div>
      </div>
      <div >
       
        <br></br>
        <button className='download'  onClick={this.download}>Download PDF</button>
        </div>
      </div>
    )
  }
}

export default Temp2