const mongoose = require("mongoose")



const StudentsSchema = new mongoose.Schema(
    {
        name:String,
        phone:String,
        age:Number
    }
    ,{
        timestamps:true
    }
)


const Student = mongoose.model("Student",StudentsSchema)


module.exports = Student