const monoogse = require('mongoose');
 async function connectDB() {
    await monoogse.connect(process.env.MONGO_URL)
    console.log("Connected to DB");
 }

 module.exports=connectDB