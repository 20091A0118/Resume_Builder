import React, { Component } from 'react'
import html2pdf from 'html2pdf.js'
export class ShowData extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name:"",
         no:"",
         email:"",
         place:"",
         education1:"",
         institute1:"",
         education2:"",
         institute2:"",
         education3:"",
         institute3:"",
         skills:"",
         project:"",
         certification:"",
         declaration:""

        
      }
    }
    download=()=>{
      const content=document.getElementById('pdf')
      html2pdf().from(content).save('Resume.pdf')
    }
  render() {
    return (
     <div>
      <div className='both'>
        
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
        <textarea value={this.state.education1} onChange={(e)=>{this.setState({education1:e.target.value})}}/><br></br>
        <textarea value={this.state.institute1} onChange={(e)=>{this.setState({institute1:e.target.value})}}/>
        <br></br>
        <label>Education Details-2</label>
        <textarea value={this.state.education2} onChange={(e)=>{this.setState({education2:e.target.value})}}/><br></br>
        <textarea value={this.state.institute2} onChange={(e)=>{this.setState({institute2:e.target.value})}}/>
        <br></br>
        <label>Education Details-3</label>
        <textarea value={this.state.education3} onChange={(e)=>{this.setState({education3:e.target.value})}}/><br></br>
        <textarea value={this.state.institute3} onChange={(e)=>{this.setState({institute3:e.target.value})}}/>
        <hr></hr><br></br>
        <label>Skills </label>
        <textarea value={this.state.skills} onChange={(e)=>{this.setState({skills:e.target.value})}}/>
        <hr></hr><br></br>
        <label>Projects </label>
        <textarea value={this.state.project} onChange={(e)=>{this.setState({project:e.target.value})}}/>
        <hr></hr><br></br>
        <label>Certifications </label>
        <textarea value={this.state.certification} onChange={(e)=>{this.setState({certification:e.target.value})}}/><hr></hr><br></br>
        <label>Declaration </label>
        <textarea value={this.state.declaration} onChange={(e)=>{this.setState({declaration:e.target.value})}}/>
        <br></br>
        </form>
        </>
        <br></br>
        <br></br>
        
        
        <div id='pdf'>
          
          <h1 className='res'>RESUME</h1>
            <form className='real'>
        <div className='tname'>
        <h2>{this.state.name}</h2>
        </div>
      
        <div className='bio'>
        <p> {this.state.no}</p>
        <br></br>
        <p> {this.state.email}</p>
        <br></br>
        <p> {this.state.place}</p>
        <br></br>
        </div>
        <hr></hr>
        <div className='edu'>
          <h3>Education</h3>
        <h4> {this.state.education1}</h4>
        <h5>{this.state.institute1}</h5>
        
        <h4> {this.state.education2}</h4>
        <h5>{this.state.institute2}</h5>
       
        <h4> {this.state.education3}</h4>
        <h5>{this.state.institute3}</h5>
        
        </div>
        <hr></hr>
        <div className='skill'>
        <h4>Skills:</h4>
       <div className='matter'><h5> {this.state.skills}</h5></div>
        <br></br>
        </div>
        <hr></hr>
        <div className='project'>
        <h4>Projects: </h4>
       <div className='matter'><h5> {this.state.project}</h5></div>
        <br></br>
        </div>
        <hr></hr>
        <div className='certificate'>
        <h4>Certifications:</h4>
        <div className='matter'><h5>{this.state.certification}</h5></div>
        <br></br>
        </div>
        <hr></hr>
        <div className='declare'>
        <h4>Declaration:</h4>
        <div className='matter'>
        <h5>{this.state.declaration}</h5></div>
        
        </div>
        </form>
        </div>
        <div>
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

export default ShowData