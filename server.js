const express = require("express");
require('dotenv').config();
const connectdb = require("./config/db.config");
// 
const StudentRoutes = require("./routes/StudentRoutes");


const app = express();

app.use(express.json());
app.use("/students", StudentRoutes)
 


connectdb()


app.listen(process.env.port, () => {
  console.log("server started port 3000 hey arunn");
});



