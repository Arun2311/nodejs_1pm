const express  =  require("express")
const {handleregister,handlelogin} =  require("../controllers/Register.Controller");

const router = express.Router();


router.post("/register" ,handleregister)

router.post("/login" ,handlelogin)


module.exports = router