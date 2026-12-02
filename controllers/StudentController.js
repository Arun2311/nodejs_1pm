const Student = require("../models/StudentModel")

 const getStudents = async (req,res) =>{
  try {

    let result = {}
    if (req.query.name) {

       result = await Student.find({name:req.query.name});
      res.send({
        data: result,
         message :"data sent"

      });

    } else {

       result = await Student.find();
      res.send({
        data: result,
        message :"data sent"
      });

    }
  } catch (err) {
    res.send(err);
  }
}


const handleaddstudent = async (req,res) =>{
  
  try{

    let datas=  req.body

    const stud =  new Student(datas)
    await stud.save()

    res.send({
      data: stud,
      message:"data received sucessfully"
    })

  }catch(Err){
    res.send(Err)
  }
}


const updateStudent =async (req,res) =>{

  try{

    let id = req.params.id

    let updateddata = req.body


    let stud = await Student.findByIdAndUpdate(id,updateddata,{new:true})

    res.send({
      data: stud,
      message:"data updated sucessfully"
    })
    
  }catch(err){

    res.send(err)

  }


}


const deleteStudent =async (req,res) =>{

  try{

    let id = req.query.id



    let stud = await Student.findByIdAndDelete(id)

    res.send({
      // data: stud,
      message:"data deleted sucessfully"
    })
    
  }catch(err){

    res.send(err)

  }

}



module.exports={getStudents,handleaddstudent,updateStudent,deleteStudent}