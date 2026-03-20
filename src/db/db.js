const mongoose = require("mongoose")

async function connectDB() {

  try{
    await mongoose.connect(process.env.MONGO_URI)

    console.log("MongoDB Connected")
  }
  catch(err){
    console.log("Database Not Connected",err)
  }
  
}

module.exports = connectDB;