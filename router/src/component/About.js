// import React, { Component } from 'react'
// export class About extends Component {
//   render() {
//     return (
//       <div>
//         <u className='hel'>About</u>
//         <h1>What is Resume ?</h1>
//         <p>A resume, also known as a CV (curriculum vitae), is a formal document presenting your professional qualifications to secure a job. It highlights essential skills, education, notable accomplishments, and relevant work experience, creating a compelling snapshot of your background and abilities, increasing your chances of getting hired. Resume writing doesn’t have to be hard if you have the right tools and the best resume formats at your fingertips.
// <br></br>
// While your ultimate goal with a resume is to get a job, the first purpose it serves is to attract enough attention to get you an interview. Recruiters may go through hundreds of resumes and only pick a few to interview. A well-written and well-formatted resume gets your foot in the door so you can wow them with your communication and personal interview skills.
// <br></br>
// No matter what type of resume layout you choose, it should be a snapshot of your relevant life and work experience, skills and communication ability. Think of your resume as a one-page advertisement, and you are the product. Combined with a well-written cover letter, your resume gets you through the door for the job.</p>
//       </div>
//     )
//   }
// }

// export default About
// import React, { Component } from 'react';

// export class About extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       isExpanded: false,
//     };
//   }

//   toggleContent = () => {
//     this.setState((prevState) => ({
//       isExpanded: !prevState.isExpanded,
//     }));
//   };

//   render() {
//     const { isExpanded } = this.state;

//     return (
//       <div>
//         <u className='hel' onClick={this.toggleContent}>
//           About
//         </u>
//         <h1 onClick={this.toggleContent}>What is Resume ?</h1>
//         {isExpanded && (
//           <p>
//             A resume, also known as a CV (curriculum vitae), is a formal
//             document presenting your professional qualifications to secure a
//             job. It highlights essential skills, education, notable
//             accomplishments, and relevant work experience, creating a
//             compelling snapshot of your background and abilities, increasing
//             your chances of getting hired. Resume writing doesn’t have to be
//             hard if you have the right tools and the best resume formats at your
//             fingertips.
//             <br></br>
//             While your ultimate goal with a resume is to get a job, the first
//             purpose it serves is to attract enough attention to get you an
//             interview. Recruiters may go through hundreds of resumes and only
//             pick a few to interview. A well-written and well-formatted resume
//             gets your foot in the door so you can wow them with your
//             communication and personal interview skills.
//             <br></br>
//             No matter what type of resume layout you choose, it should be a
//             snapshot of your relevant life and work experience, skills and
//             communication ability. Think of your resume as a one-page
//             advertisement, and you are the product. Combined with a
//             well-written cover letter, your resume gets you through the door
//             for the job.
//           </p>
//         )}
//       </div>
//     );
//   }
// }

// export default About;
// import React, { Component } from 'react';

// export class About extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       isExpanded: false, // Initially, the paragraph is not expanded
//     };
//   }

//   toggleParagraph = () => {
//     this.setState((prevState) => ({
//       isExpanded: !prevState.isExpanded, // Toggle the state
//     }));
//   };
//   render() {
//     const { isExpanded } = this.state;

//     return (
//       <div>
//         <u className='hel'>About</u>
//         <h1 onClick={this.toggleParagraph}>What is Resume ?</h1>
//         {isExpanded && (
//           <p>
//             A resume, also known as a CV (curriculum vitae), is a formal document presenting your professional qualifications to secure a job. It highlights essential skills, education, notable accomplishments, and relevant work experience, creating a compelling snapshot of your background and abilities, increasing your chances of getting hired. Resume writing doesn’t have to be hard if you have the right tools and the best resume formats at your fingertips.
//             <br></br>
//             While your ultimate goal with a resume is to get a job, the first purpose it serves is to attract enough attention to get you an interview. Recruiters may go through hundreds of resumes and only pick a few to interview. A well-written and well-formatted resume gets your foot in the door so you can wow them with your communication and personal interview skills.
//             <br></br>
//             No matter what type of resume layout you choose, it should be a snapshot of your relevant life and work experience, skills and communication ability. Think of your resume as a one-page advertisement, and you are the product. Combined with a well-written cover letter, your resume gets you through the door for the job.
//           </p>
          
//         )}
//          <h1 onClick={this.toggleParagraph1}>Why is a good Resume important ?</h1>
//         {isExpanded && (
//           <p>
//            When it comes to searching for a job, your resume is the first place you should start to build a solid base. A good resume is important for many reasons, including:
// <br></br>
// It sells your strongest accomplishments and skills<br></br>
// It catches the attention of recruiters and employers<br></br>
// It shows why you match the project or position<br></br>
// It helps you get a job interview, where you can sell your skills in person<br></br>
// Depending on the job, a hiring recruiter or manager receives hundreds to thousands of applications for every open spot within their companies. Resumes are the tool they use to narrow down candidates and determine which ones deserve a face-to-face interview. They are often short on time and look for ways to quickly find solid candidates for each job.
// <br></br>
// A resume can help you land your dream job if it’s written correctly. If you outline your relevant experience and skills, display what unique benefits you offer to the company and match yourself to the position, you grab the employer’s attention. Focus on what makes you different than other candidates and what you offer that no one else can.
// <br></br>
// Even if your resume doesn’t lead to the job you are applying for now, a memorable resume can be pulled up later when another position opens.
//           </p>
          
//         )}
//       </div>
//     );
//   }
// }

// export default About;
import React, { Component } from 'react';
import img11 from './img1.webp'
import Best from './Best'
export class About extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isExpandedWhatIsResume: false, // Initially, "What is Resume?" is not expanded
      isExpandedWhyIsImportant: false,
      isExpandedWhatDoesInclude: false,
      isExpandedHowToMake:false,
      isExpandedHowToFormat:false,
      isExpandedWhatType:false,
      // Initially, "Why is a good Resume important?" is not expanded
    };
  }

  toggleParagraph = (sectionName) => {
    this.setState((prevState) => ({
      [sectionName]: !prevState[sectionName], // Toggle the state for the specified section
    }));
  };

  render() {
    const { isExpandedWhatIsResume, isExpandedWhyIsImportant, isExpandedWhatDoesInclude, isExpandedHowToMake, isExpandedHowToFormat, isExpandedWhatType } = this.state;

    return (
      <div className='ter'><center>
        <u className='hel'>About</u>
        <h6 className='fgh'><u>-click on question to get answer...</u></h6>
        <h1 className='you' onClick={() => this.toggleParagraph('isExpandedWhatIsResume')}>What is Resume ?</h1>
        {isExpandedWhatIsResume && (
          <p className='rey'>
            A resume, also known as a CV (curriculum vitae), is a formal document presenting your professional qualifications to secure a job. It highlights essential skills, education, notable accomplishments, and relevant work experience, creating a compelling snapshot of your background and abilities, increasing your chances of getting hired. Resume writing doesn’t have to be hard if you have the right tools and the best resume formats at your fingertips.
            <br></br>
            While your ultimate goal with a resume is to get a job, the first purpose it serves is to attract enough attention to get you an interview. Recruiters may go through hundreds of resumes and only pick a few to interview. A well-written and well-formatted resume gets your foot in the door so you can wow them with your communication and personal interview skills.
<br></br>
No matter what type of resume layout you choose, it should be a snapshot of your relevant life and work experience, skills and communication ability. Think of your resume as a one-page advertisement, and you are the product. Combined with a well-written cover letter, your resume gets you through the door for the job.
          </p>
        )}

        <h1 className='you' onClick={() => this.toggleParagraph('isExpandedWhyIsImportant')}>Why is a good Resume important ?</h1>
        {isExpandedWhyIsImportant && (
          <p className='rey'>
            When it comes to searching for a job, your resume is the first place you should start to build a solid base. A good resume is important for many reasons, including:
           <br></br>
           * It sells your strongest accomplishments and skills<br></br>
* It catches the attention of recruiters and employers<br></br>
* It shows why you match the project or position<br></br>
* It helps you get a job interview, where you can sell your skills in person<br></br>
Depending on the job, a hiring recruiter or manager receives hundreds to thousands of applications for every open spot within their companies. Resumes are the tool they use to narrow down candidates and determine which ones deserve a face-to-face interview. They are often short on time and look for ways to quickly find solid candidates for each job.
<br></br>
A resume can help you land your dream job if it’s written correctly. If you outline your relevant experience and skills, display what unique benefits you offer to the company and match yourself to the position, you grab the employer’s attention. Focus on what makes you different than other candidates and what you offer that no one else can.
<br></br>
Even if your resume doesn’t lead to the job you are applying for now, a memorable resume can be pulled up later when another position opens.
          </p>
        )}
        
        <h1 className='you' onClick={() => this.toggleParagraph('isExpandedWhatDoesInclude')}>What does a good Resume include ?</h1>
        {isExpandedWhatDoesInclude && (
          <p className='rey'>
           <b className='qwe'> Personal details</b><br></br>
At the very least, the personal details section should include your email address, name and phone number. You may also choose to include a link to a website or portfolio, depending on the job. If you have a LinkedIn account, include that along with any relevant social media accounts.
<br></br>
LinkedIn is the biggest global network for professionals and most recruiters expect that applicants have a profile. Before you add your profile to your resume, take some time to look it over and update information, include a professional photo and remove any inappropriate material.
<br></br>
The same rules apply to any social media profiles your potential employer wants to see. Most often, recruiters use social media searches only to see how you’ll fit into the company culture. In some roles, your online “brand” is crucial to your job. We suggest that you only use social media profiles that apply to your desired job. 
<br></br>
There’s no need to include personal information such as your date of birth or any personal identification number. If you make it further in the hiring process, the recruiter can ask you for additional identifying information. In Canada and the United States, adding a photo on your resume may hurt your chances of getting an interview because of strict discrimination laws and employment policies.
<br></br>
<b className='qwe'>Resume summary or objective statement</b><br></br>
After your personal information, the next part is your resume summary. This only needs to be a short paragraph, no more than 3-4 sentences. In your own words, this paragraph highlights your greatest career achievements and top skills. 
<br></br>
Resume objectives can be used in place of resume summaries and are the better option for those who are just starting in a career and don’t have a lot of experience, or any at all. An objective focuses on your plans for your career and what your goals are for the new role.
<br></br>
<b className='qwe'>Work experience</b><br></br>
The next part of writing your own resume is extremely important. After a well-written, pointed summary, it’s time to include your work experience and previous jobs. In this section, keep it simple. Rather than a long list of generic bullet points that apply to your position, include specifics. 
<br></br>
Work experience should be listed in reverse-chronological order, meaning you start with your most recent job and go backward from there. In each section of your work history, including the following:
<br></br>
* Your job titles or positions written with clarity in bold so they’re easy to find<br></br>
* Dates employed<br></br>
* The company name<br></br>
* A short bullet list of your main achievements and duties<br></br>
As you write your work experience, make it as concise as possible. Always start your bullets with a verb and keep it to only three or four. 
<br></br>
If you have too many jobs to list, choose the ones that are relevant to the new job you’re applying for and stay within 15 years. If you have a resume without work experience, feel free to include volunteer work, extracurricular activities and internships.
<br></br>
A gap in your resume doesn’t have to be a big deal. If you’re unemployed for a time, get involved with an organization in your industry. Take classes to continue your education. Include unpaid work on your resume. List only the years of your work experience rather than the months.
<br></br>
<b className='qwe'>Education</b><br></br>
After your work history, enter your education information. Again, the resume education section goes in reverse-chronological order. If you have extensive experience in your field, include your degree, the university or school name, and the year you graduated.
<br></br>
If you don’t have a lot of experience, include academic achievements, relevant coursework, your GPA and a thesis or dissertation title if you are in graduate school.
<br></br>
If you have a college degree of any type, don’t include your high school diploma to keep your resume relevant to the situation. Include any advanced degrees you have, just make sure they are in the right order (reverse chronological).
<br></br>
<b className='qwe'>Hard and soft skills</b><br></br>
Next, it’s time to list the relevant skills that make you a great candidate for the job. To make an amazing resume, always include a mix of both soft and hard skills.
<br></br>
Soft skills are transferable skills that are beneficial in all jobs, and include proficiency in for example:
<br></br>
* Communication<br></br>
* Time management<br></br>
* Interpersonal<br></br>
* Problem-solving<br></br>
* Adaptability<br></br>
* Teamwork<br></br>
Hard skills are more like technical skills and specific to the job you want, and include expertise in for example:
<br></br>
* Writing <br></br>
* Presentation<br></br>
* Marketing<br></br>
* Computer skills<br></br>
* Project management<br></br>
* Analytical skills<br></br>
List skills in a single-item bullet point list with a short description of your proficiency. Provide a few words for context and change the skills to be relevant for each job you apply for.
<br></br>
<b className='qwe'>Languages</b><br></br>
Including language skills on your resume is advisable, even if they aren’t directly relevant to the job. It shows cultural competence and global awareness, which are highly valued by employers in today's interconnected world. 
<br></br>
When listing your language skills, make sure to include your level of proficiency for every language you mention. You can describe your comprehension with the levels of “beginner”, “intermediate”, “conversational”, “fluent” and “native”, or use an official scaling system like the ACTFL scale, the CEFR scale or ILR scale. If you have taken language courses or obtained language certifications, then make sure to include these as well.
<br></br>
When discussing languages on your resume, always be honest. You could be tested during a job interview, so be realistic about your ability.
<br></br>
<b className='qwe'>Achievements and awards</b><br></br>
There is a difference between awards and achievements and it’s important to understand that when you go to list them on your resume. They can both highlight your value, distract from a lack of work experience and help catch a hiring manager’s attention. They can be listed throughout your resume if they aren’t widely recognized, or you can create a separate section for them to show how you stand out.
<br></br>
An achievement is something that illustrates that you excelled, exceeded expectations or provided value on top of what you were expected to do. Awards are given to groups or individuals by businesses, external bodies, academic institutions or third-party groups and usually involve an official certificate or ceremony.
<br></br>
Any time you add an achievement or award to your resume, use ones that are recent and relevant to the job you are applying for.
<br></br>
<b className='qwe'>Extracurricular activities</b><br></br>
Extracurricular activities can be used to demonstrate transferable skills, and should be included on your resume in two situations:
<br></br>
* You are in school or have recently graduated and don’t have a lot of paid work or internship experience.<br></br>
* You are in school or have recently graduated and your extracurricular role highlights a skill or position that is especially relevant to the job you want.<br></br>
Some examples of extracurricular activities that would go on a resume are volunteer services, student government, tutoring, arts organizations, academic societies of clubs, media or publications, and community and civic activities.
<br></br>
<b className='qwe'>Hobbies and interests</b><br></br>
Keep your resume free of hobbies and interests that are generic, and focus on those that are unique or exciting. This section usually gives the hiring team an idea of how you will fit into the company atmosphere and culture. Always be honest about your hobbies and interests, because they can come back to bite you if you aren’t honest about what you enjoy.
<br></br>
Hobbies and interests aren’t always necessary in a resume. While they can be a good placeholder if you lack experience, this section should be eliminated for solid experience, education or skills.
<br></br>
<b className='qwe'>References</b><br></br>
Unless your potential employers have asked for them, don’t include references on your resume. If your resume does need references, include at least three of them, and always get the okay from the person before you list them.
          </p>
        )}
      <h1 className='you' onClick={() => this.toggleParagraph('isExpandedHowToMake')}>How to make a Resume ?</h1>
        {isExpandedHowToMake && (
          <p className='rey'>
           A resume should include personal information, an objective or summary statement, work experience, education, and hard and soft skills. If you have room left over, include languages, achievements and awards, extracurricular activities, and hobbies and interests. Only include references if the company asks for them.
<br></br>
Many software programs come with built-in resume templates, so there are many ways to make a resume online. Two of the most popular tools used for creating resumes are Microsoft Word and Google Docs. However, while these tools are useful, they do have their disadvantages.
<br></br>
One of the main drawbacks of using Microsoft Word or Google Docs to create your resume is that it can be time-consuming to get the formatting just right. Another downside is that many of the templates lack originality and won’t help you stand out. The chances of other applicants using the same format as yours are high when you use programs such as Google or Microsoft.
<br></br>
A resume builder is a better option if you want to be assured your resume is polished and up to date with the latest trends. A resume builder like Jobseeker offers a wide variety of interactive, easy to use resume templates that help you meet your ultimate goal: to stand out in the application process. Not only do you have templates to work with, but prompts and examples that make for a much more robust, effective resume.
          </p>
        )}  
         <h1 className='you' onClick={() => this.toggleParagraph('isExpandedHowToFormat')}>How to format and structure a Resume ?</h1>
        {isExpandedHowToFormat && (
          <p className='rey'>
            The format and structure of a professional resume is important. The content is what gets you the job, but an aesthetically pleasing resume shows that you took the time to get it right, and that you have the basic computer skills to make it look good. Here are some formatting tips when it comes to writing a resume:
<br></br>
* Content should be left-aligned<br></br>
* Margins should be at one inch<br></br>
* Use an easy-to-read, professional font<br></br>
* Clearly divide each section<br></br>
* Use clear headers for every section<br></br>
* Use bullet points whenever possible for conciseness<br></br>
* Try to keep your resume to one page<br></br>
There are many professional fonts you can use, including Cambria, Times New Roman, Calibri, Georgia, Arial, Lato and Didot. Your name and header sections should be larger, but keep the basic font size between 10 and 12 points for normal text. Headers and section titles should be between 14-16 points. 
<br></br>
Between text, use 1.0 or 1.15 line spacing, and adjust that to double lines after any subheadings. You can increase or decrease if your resume is too full or too empty.
          </p>
        )}
        {/* <h1 className='you' onClick={() => this.toggleParagraph('isExpandedWhatType')}>What type of Resumes are there ?</h1>
        {isExpandedWhatType && (
          <p className='rey'>
            There are many types of resumes, and choosing the right resume format depends a lot on the job you apply for.
<br></br>
<b className='qwe'>Chronological resume</b><br></br>
A chronological resume is most commonly used in today’s professional world. It starts with a summary or objective, followed by your professional experience, education, and finally your skills and abilities. Make sure to list your experience and education in reverse chronological order, starting with your most recent job, moving backwards. This type of resume prioritizes relevant professional experience and achievements, and is most suitable for candidates with a linear career history.
<br></br>
<b className='qwe'>Skills based resume</b><br></br>
A skills-based resume (also known as a functional resume) highlights your skills and experience rather than your chronological work history. It is ideal if you have a gap in your employment history or are changing careers, as it takes attention away from the timeline of your resume and instead emphasizes your transferable skills.
<br></br>
<b className='qwe'>Combination resume</b><br></br>
A combination resume format (also known as a hybrid resume) merges a chronological resume and a functional resume format. The focus is balanced between skills and work history and is ideal for job candidates with an extremely specific set of skills or extensive experience.
<br></br>
<b className='qwe'>Other resume types</b><br></br>
For job seekers looking to work in creative fields who want a twist on a traditional resume, a creative resume is a valuable option. A creative resume may include an infographic, online portfolio or a video. While you include the same information you would on a traditional resume, a creative resume gives you the chance to present that information in an interesting and fun way. A creative resume done right catches the attention of a hiring manager and removes the attention from a lack of professional work experience. It allows the focus to be on your qualifications and skills rather than former jobs.
<br></br>
A video resume is a short video, usually included with a job application that provides an actual demonstration of your personality, skills and qualifications. Video resumes are often used in design, marketing, tech, fashion, and media industries. While a video resume can be a valuable supplemental tool, your formal written resume should always be your primary application. A video resume is not a quick snapshot, but rather a structured, scripted, sincere visual representation of what you have to offer.
          </p>
        )} */}
        </center>
        <Best/>
      </div>
    );
  }
}

export default About;

