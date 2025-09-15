import React, { Component } from 'react'
import html2pdf from 'html2pdf.js'
export class Temp4 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        name:"",
        role:"",
        no:"",
        email:"",
        place:"",
        about:"",
        skill1:"",
        skill2:"",
        skill3:"",
        exp:"",
        pos:"",
        com:"",
        time:""
        
      }
    }
    download=()=>{
        const content=document.getElementById('temp4')
        html2pdf().from(content).save('Resume4.pdf')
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
            <label>Role</label>
            <input value={this.state.role} onChange={(e)=>{this.setState({role:e.target.value})}}/><br></br><br></br>
            <label>Mobile</label>
            <input value={this.state.no} onChange={(e)=>{this.setState({no:e.target.value})}}/><br></br><br></br>
            <label>Email</label>
            <input value={this.state.email} onChange={(e)=>{this.setState({email:e.target.value})}}/><br></br><br></br>
            <label>Place</label>
            <input value={this.state.place} onChange={(e)=>{this.setState({place:e.target.value})}}/><br></br><br></br>
            <hr></hr>
            <br></br>
            <label>About Me</label>
            <input value={this.state.about} onChange={(e)=>{this.setState({about:e.target.value})}}/><br></br>
        <label>Skills </label>
        <label>Technical</label>
        <input value={this.state.skill1} onChange={(e)=>{this.setState({skill1:e.target.value})}}/><br></br>
        <label>SoftSkills</label>
        <input value={this.state.skill2} onChange={(e)=>{this.setState({skill2:e.target.value})}}/><br></br>
        <label>Others</label>
        <input value={this.state.skill3} onChange={(e)=>{this.setState({skill3:e.target.value})}}/><br></br>
        <hr></hr><br></br>
        <label>Experience</label><br></br>
        <label>Job Title</label>
        <textarea value={this.state.pos} onChange={(e)=>{this.setState({pos:e.target.value})}}/><br></br>
        <label>Company</label>
        <textarea value={this.state.com} onChange={(e)=>{this.setState({com:e.target.value})}}/><br></br>
        <label>Time</label>
        <textarea value={this.state.time} onChange={(e)=>{this.setState({time:e.target.value})}}/>
        <br></br>
        <label>Responsibilities</label>
        <textarea value={this.state.exp} onChange={(e)=>{this.setState({exp:e.target.value})}}/>
      
       
        </form>
        </>
        </div>

        {/* resume div starts */}

        <div id='temp4' className='Temp4'>
        <body>
    <div class="container4">
        <header>
            <h1 class="name4">{this.state.name}</h1>
            <p class="job-title4">{this.state.role}</p>
        </header>
        <section class="contact4">
            <h2>Contact Information</h2>
            <p class="email4">{this.state.email}</p>
            <p class="phone4">{this.state.no}</p>
            <p class="address4">{this.state.place}</p>
        </section>
        <section class="about4">
            <h2>About Me</h2>
            <p class="about-text4">{this.state.about}</p>
        </section>
        <section class="skills4">
            <h2>Skills</h2>
            <ul>
            <li>Technical:{this.state.skill1}</li>
                <li>SoftSkills:{this.state.skill2}</li>
                <li>Others:{this.state.skill3}</li>
            </ul>
        </section>
        <section class="experience4">
            <h2>Work Experience</h2>
            <div class="experience-item4">
                <h3 class="job-title4">{this.state.pos}</h3>
                <p class="company4">{this.state.com}</p>
                <p class="date4">{this.state.time}</p>
                <ul class="responsibilities4">
                    <li>{this.state.exp}</li>
                </ul>
            </div>
        </section>
    </div>
</body>

        </div>
      </div>

      <div >
      {/* <br></br> */}
      <br></br>
      <button className='download'  onClick={this.download}>Download PDF</button>
      </div>
      </div>
    )
  }
}

export default Temp4