const Register = require("../models/RegisterModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")



const handleregister = async (req,res) =>{
  
  try{

    let datas=  req.body

    datas.password = await bcrypt.hash(datas.password,10)

    const reg =  new Register(datas)
    await reg.save()

  

    res.send({
      data: reg,
      message:"register completed"
    })

  }catch(Err){
    res.send(Err)
  }
}


const handlelogin = async (req,res) =>{
  try{

    let datas = req.body

    console.log(datas);
    

    const user  = await Register.findOne({"phone":datas.phone})

   
    const ismatch = await bcrypt.compare(datas.password,user.password)

    if(ismatch){

      const token =  jwt.sign(
        {id:user._id},
        process.env.jwt_secret_key,
        {expiresIn:"1d"}
      )


      return res.send({
        "message":"login succefully",
        "login":true,
        "token": token
 })
    }
    else{
      return  res.send({
        "message":"login failed ",
        "login":false,
        "token": null
      })
    }



    

  }catch(err){

    res.send(err)

  }

}


module.exports = {handleregister,handlelogin}