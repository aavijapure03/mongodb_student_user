const Users = require('../models/user')
const bcrypt = require('bcrypt')
const {generateToken} = require('../utils/jwt')

exports.register = async(req,res)=>{
    try{
        const {fullName,emailAddress,mobileNo,password} = req.body
        const existingUsers = await Users.find({fullName})
        if(existingUsers.length != 0){
            return res.json({status:false,message:'Account Already Exists!!'})
        }
        const hashedPassword= await bcrypt.hash(password,10)
        const user = await Users.create({
            fullName:fullName,
            emailAddress:emailAddress,
            mobileNo:mobileNo,
            password:hashedPassword
        })
        res.json({status:true,message:'User Registered Successfully!!'})
    }
    catch(error){
        res.json({status:false,message:'Internal Server Error'})
    }
}

exports.login = async(req,res)=>{
    try{
        const {emailAddress,password} = req.body
        const user = await Users.findOne({emailAddress})
        if(!user){
            return res.json({status:false,message:'User Not Found!!'})
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(isMatch){
            //login successfull
            const token = generateToken(user)
            res.json({status:true,message:{id:user.id,
                fullName:user.fullName,
                emailAddress:user.emailAddress
            },token:token})
        }
        else{
            res.json({status:false,message:'Wrong Password'})
        }
        
    }
    catch(error){
        console.log(error)
        res.json({status:false,message:'Internal Server Error'})
    }
}