import React, { Component } from 'react'
// import './About.css'
// import mine from '../component/mine.jpeg'

export class About extends Component {
  render() {
    return (
      <div>
        <div class="about"><h1 class="heading">About us</h1>
        <div class="i11"></div>
        
          {/* <p>Welcome to our website! We are a team of passionate individuals dedicated to providing excellent courses in our field */}
          <h2 className='welcome'>Welcome to CODETech!</h2>
          <div class="i22">
          
            <p>At CODETech, we are passionate about learning and committed to helping you achieve your educational goals. 
              Our platform was founded with the vision of making quality education accessible to everyone, anywhere, and at any time.</p>
           <h4 className='mission'>Our Mission </h4> 
           <p>Our mission is to empower learners of all backgrounds to acquire new skills, enhance their knowledge, and pursue 
            their passions. We believe that education is the key to personal and professional growth, and we strive 
            to provide the tools and resources you need to succeed.
            <h4 className='mission'>Why Choose Us?</h4>
            <p>
            <b>Diverse Course Catalog:</b> We offer a wide range of courses spanning various subjects. 
            Whether you're a beginner or an expert, there's something here for you.<br></br>
            <b>Flexible Learning:</b> We understand that life is busy, so our courses are designed to fit your schedule.
             Learn at your own pace, on your own terms.<br></br>
             <b>Interactive Learning:</b> Engage with fellow learners, participate in discussions, and access interactive
             materials to enhance your learning experience.
            </p>
            </p>
            <h4 className='mission'>Our Team</h4>
            <img class="chandu"/>
        <img class="aashri"/>
        <img class="bro"/>
        <div class="bgc">
        <div class="boxes">
          <div class="box1"><br></br><br></br><p class="text1">Hi! I am Chandana.<br></br>I always believe in learning 
          <br></br>"Keep Training and Keep Learning untill you get it right.."</p></div>
          <div class="box1"><br></br><br></br><p class="text1">Hey! I am Aashritha.<br></br>Here you are to learn different courses.
          <br></br>"Continue to study and Learn new skills"</p></div>
          <div class="box1"><br></br><br></br><p class="text1">Hello.. This is Kavya.<br></br>This is the time to study.
          <br></br>"Motivate yourself and Dont stop learning"</p></div>
        </div>
        <img class="nani"/>
        <img class="prathap"/>
        <div class="boxes1">
          <div class="box4"><br></br><br></br><p class="text1">Hey..! This is Nani<br></br>We are in a competitive world<br></br>
          "Learn more and more to be unique in this world.."</p></div>
          <div class="box4"><br></br><br></br><p class="text1">Hi..! I am prathap<br></br>Time is precious.So utilize your time for learning new things<br></br>
          "Continuous learning is key to your success"</p></div>
          </div>
        </div><br></br><br></br>
        <div className='endtag'>
          We value your feedback and are here to assist you. If you have any questions, 
          suggestions, or concerns, please don't hesitate to reach out to us at 
          <a href=""> www.codetech05@gmail.com</a><br></br><br></br>
          Thank you for choosing <b>CODETecH</b> platform as your partner in education. 
          We look forward to helping you on your learning journey!
          </div>
        
        </div>
        </div>
        
        
        
        
      </div>
    )
  }
}

export default About