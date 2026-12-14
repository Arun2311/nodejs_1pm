const express = require("express");
require('dotenv').config();
const connectdb = require("./config/db.config");
// 
const RegisterRoutes = require("./routes/Register.Routes");


const app = express();



app.use(express.json());
app.use("/", RegisterRoutes)
 


connectdb()








app.listen(process.env.port, () => {
  console.log("server started port",process.env.port);
});



