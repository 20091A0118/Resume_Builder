import React from 'react'
import { useNavigate } from 'react-router-dom'
import img1 from './bg11.webp'
import './abc.css'
import img5 from './lgg.png'
import img3 from './res.jpeg'
import img4 from './res2.png'
import ss1 from './s1.jpg'
import ss2 from './s2.jpg'
import ss3 from './s3.jpg'
import ss4 from './s4.jpg'
import ss5 from './s5.jpg'
import ss6 from './s6.jpg'
import ss7 from './s7.jpg'
import ss8 from './s8.jpg'
import ss9 from './s9.jpg'

const Home = () => {
  const navigate=useNavigate()
  return (
    <div>
        <div>
        <img className='lgg' src={img5}/>
        <h1 className='a'>Welcome!</h1>
        <h2 className='b'>To The Resume Builder</h2>
        <u className='c'>
            <h3 className='d'>Create a Professional Resume</h3>
            </u>
        <p className='f'>Fill in the blanks, choose a template, and download your resume instantly.</p>
        <a href='/product' className='e'>Create Resume</a>
        {/* <a  href='/product'>Product</a> */}
        <img class="bg" src={img1}/>
        
        </div>
        <br></br>
        <br></br>
        <br></br>
        
        <div className="container">
        
            <div className="flex-box item1">
            <h1 className='hd1'>What is Resume ?</h1>
              <img className="img3" src={img3}/>
              <br></br>
              <p className='para1'>A resume is a crucial document used in the job application process. It serves as a concise summary of an individual's education, work experience, skills, achievements, and other relevant qualifications. Resumes are typically submitted to potential employers when applying for a job, internship, or any professional opportunity.</p> 
              <a href='/about' className="but2">Learn More</a>
              </div>
              
              </div>
              
       
        <div className="flex-box item2">
            <h1 className='hd2'>How to write Resume ?</h1>
        <div> <img className="img4" src={img4}/></div>
        <br></br>
        <br></br>
        <div> <p className="para">"Welcome to our comprehensive guide on how to write a winning resume! Crafting an impressive resume is an essential step in your job search journey, and we are here to provide you with expert guidance to help you stand out from the crowd.</p></div>
        
        
        <a href='/about' className="but3">Learn More</a>
        </div>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
        
        <div className='slider'>
          <div className='slide-track'>
            <div className='slide'>
            <img className='asd' src={ss1}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss2}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss3}/>
            </div>
            <div className='slide'>
            <img  className='asd'src={ss4}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss5}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss6}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss7}/>
            </div>
            <div className='slide'>
            <img className='asd' src={ss8}/>
            </div>
            
          </div>
</div>
<div className='qw'>
            <h1 className='g'>Impress potential<br></br>employers with<br></br>your resume</h1>
            <h2 className='h'>Follow step-by-step professional guidance to<br></br>create a polished resume in minutes.</h2>
            <button className="but4">Create Resume</button>

        </div>
    </div>
  )
}

export default Home