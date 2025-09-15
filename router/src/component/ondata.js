// import React, { Component } from 'react'
// import axios from 'axios'
// import Data from './dataa'
// export class Ondata extends Component {
//   constructor(props) {
//     super(props)
//     this.state = {
//        list:[],
//        popupbool:false,
//        Name:"",
//        Emailid:"",
//        Number:""
//     }
//   }
//   componentDidMount(){
//     axios.get('http://localhost:3000/res-api').then(res=>{
//       this.setState({list:res.data})
//     }).catch()
//   }
//   deleteRes = (id)=>{
//     axios.delete(`http://localhost:3000/res-api/${id}`).then(res=>{console.log(res)})
//     .catch(err=>{console.log(err)})
//     alert("Data Deleted")
//     window.location.reload()
//   }
//   cancel=(e)=>{
//     this.setState({popupbool:false})
//     e.preventDefault()
//   }
//   showPopup = (id,Name,Emailid,Number)=>{
//     this.setState({popupbool:true,
//       Name:Name,
//       Emailid:Emailid,
//       Number:Number,
//       id:id
//     })
//   }
//   updateRes=()=>{
//     const {id,firstName,lastName,age,salary} = this.state
//     axios.put(`http://localhost:3000/res-api/${id}`,{
//       Name:Name,
//       Emailid:Emailid,
//       Number:Number
//     }).then(res=>{
//       console.log(res)
//     }).catch(err=>{
//       console.log(err)
//     })
//   }
  
//     render() {
//       const {firstName,lastName,age,salary} = this.state
//       return (
//         <div>
//           <dataa/>
//           <table className='emp-table'>
//             <thead>
//               <tr>  
//                   <th>Name</th>
//                   <th>Emailid</th>
//                   <th>Number</th>
//                   <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {this.state.list.map(x=>(<>
//                 <tr>
//                   <td>{x.Name}</td>
//                   <td>{x.Emailid}</td>
//                   <td>{x.Number}</td>
//                   <td><button onClick={()=>this.showPopup(x._id,x.Name,x.Emailid,x.Number)}>Update</button></td>
//                   <td><button onClick={()=>this.deleteEmp(x._id)}>Delete</button></td>
//                 </tr>
//                 </>))}
//             </tbody>
//           </table>

//           {this.state.popupbool?<><div className='pop-up'>
//                 <form className='form-update'>
//                   <button onClick={this.cancel} className='popup-cancel'>X</button>
//                   <label>Name</label>
//                   <input value={Name} onChange={(e)=>{this.setState({Name:e.target.value})}}/><br></br>
//                   <label>Emailid</label>
//                   <input value={Emailid} onChange={(e)=>{this.setState({Emailide:e.target.value})}}/><br></br>
//                   <label>Number</label>
//                   <input value={Number} onChange={(e)=>{this.setState({Number:e.target.value})}}/><br></br>
//                   <button onClick={this.updateEmp}>Update</button>
//                 </form>

//             </div></>:""}
//         </div>
//       )
//     }
// }
// export default Ondata