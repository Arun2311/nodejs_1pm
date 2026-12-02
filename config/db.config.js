const mongoose = require("mongoose");

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.db_url);

    console.log("db connected");
  } catch (err) {
    console.log(err, "db error changed data ");
  }
};

module.exports = connectdb;
