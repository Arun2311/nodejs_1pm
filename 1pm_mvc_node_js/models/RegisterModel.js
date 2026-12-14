const mongoose = require("mongoose")



const RegisterSchema = new mongoose.Schema(
    {
        name:String,
        phone:String,
        mail:String,
        password:String
       
    }
    ,{
        timestamps:true
    }
)


const Register = mongoose.model("Register",RegisterSchema)


module.exports = Register