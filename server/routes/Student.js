// const express=require('express')
// const router=express.Router()
// const ResModel=require('../Model/user.model')
// router.post('/',(req,res)=>{
//     let newRes=new ResModel({
//         Name:req.body.Name,
//         Emailid:req.body.Emailid,
//         Number:req.body.Number
//     })
//     newRes.save()
//     .then(response=>{
//         res.send(response)
//     })
//     .catch(err=>{
//         res.send(err)
//     })
// })
// router.get('/',(req,res)=>{
//     ResModel.find()
//     .then(response=>{
//         res.send(response)
//     })
//     .catch(err=>
//         res.send(err)
//     )
// })
// router.put('/:id',(req,res)=>{
//     const idQuery=req.params.id
//     ResModel.findByIdAndUpdate(idQuery,{$set:req.body})
//     .then(response=>{
//         res.send(response)
//     })
//     .catch(err=>
//         res.send(err)
//     )
// })
// router.delete('/:id',(req,res)=>{
//     const idQuery=req.params.id
//     ResModel.findByIdAndDelete(idQuery)
//     .then(response=>{
//         res.send(express.response)
//     })
//     .catch(err=>
//         res.send(err))
// })
// module.exports=router