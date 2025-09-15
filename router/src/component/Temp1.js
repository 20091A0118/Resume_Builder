import React, { Component } from 'react'
import html2pdf from 'html2pdf.js'
export class Temp1 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        name:"",
        no:"",
        email:"",
        place:"",
        role:"",
        education1:"",
        institute1:"",
        education2:"",
        institute2:"",
        education3:"",
        institute3:"",
        experience:"",
        exprole:"",
        time:""
      }
    }
    download=()=>{
        const content=document.getElementById('temp1')
        html2pdf().from(content).save('Resume1.pdf')
      }
  render() {
    return (
        <div>
      <div className='both'>
         <div >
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
            <label>Education Details-1 </label>
        <textarea value={this.state.education1} onChange={(e)=>{this.setState({education1:e.target.value})}}/>
        <textarea value={this.state.institute1} onChange={(e)=>{this.setState({institute1:e.target.value})}}/><br></br>
        <br></br>
        <label>Education Details-2</label>
        <textarea value={this.state.education2} onChange={(e)=>{this.setState({education2:e.target.value})}}/>
        <textarea value={this.state.institute2} onChange={(e)=>{this.setState({institute2:e.target.value})}}/><br></br>
        <br></br>
        <label>Education Details-3</label>
        <textarea value={this.state.education3} onChange={(e)=>{this.setState({education3:e.target.value})}}/>
        <textarea value={this.state.institute3} onChange={(e)=>{this.setState({institute3:e.target.value})}}/><br></br>
        <hr></hr><br></br>
        <label>Company Name </label>
        <textarea value={this.state.experience} onChange={(e)=>{this.setState({experience:e.target.value})}}/><br></br>
        <label>Role</label>
        <input value={this.state.exprole} onChange={(e)=>{this.setState({exprole:e.target.value})}}/><br></br>
        <label>period</label>
        <input value={this.state.time} onChange={(e)=>{this.setState({time:e.target.value})}}/><br></br>
        {/* <label>Projects </label>
        <textarea value={this.state.project} onChange={(e)=>{this.setState({project:e.target.value})}}/>
        <hr></hr><br></br>
        <label>Certifications </label>
        <textarea value={this.state.certification} onChange={(e)=>{this.setState({certification:e.target.value})}}/><hr></hr><br></br>
        <label>Declaration </label>
        <textarea value={this.state.declaration} onChange={(e)=>{this.setState({declaration:e.target.value})}}/>
        <br></br> */}
        </form>
        </>
      </div>
      {/* Resume div starts */}
      <div id='temp1' className='Temp1'>
      <body>
    <div class="container">
        <header>
            <h1>{this.state.name}</h1>
            <p className='ppp'>{this.state.role}</p>
            <br></br>
            <br></br>
        </header>
        <section class="contact">
            <h2>Contact Information</h2>
            <p className='ppp'>Email: {this.state.email}</p>
            <p className='ppp'>Phone: {this.state.no}</p>
            <p className='ppp'>Address: {this.state.place}</p>
        </section>
        <br></br>
        <br></br>
        {/* <hr></hr> */}
        <section class="education">
            <h2>Education</h2>
            <div class="education-item">
                <h3>{this.state.education1}</h3>
                <p className='ppp'>{this.state.institute1}</p>
                
                <br></br>
                <h3>{this.state.education2}</h3>
                <p className='ppp'>{this.state.institute2}</p>
                
                <br></br>
                <h3>{this.state.education3}</h3>
                <p className='ppp'>{this.state.institute3}</p>
                <br></br>
                
            </div>
        </section>
        <br></br>
        <br></br>
        
        <section class="experience">
            <h2>Work Experience</h2>
            <div class="experience-item">
                <h3>Company Name:{this.state.experience}</h3>
                <p className='ppp'>{this.state.exprole}</p>
                <p className='ppp'>{this.state.time}</p>
                {/* <ul>
                    <li>Developed and maintained websites using HTML, CSS, and JavaScript.</li>
                    <li>Collaborated with cross-functional teams to deliver web projects on time.</li>
                </ul> */}
            </div>
        </section>
    </div>
</body>

      </div>
     
       
       
       
      </div>
      <br></br>
      <br></br>
        <button className='download'  onClick={this.download}>Download PDF</button>
        <br></br>
      </div>
    )
  }
}

export default Temp1