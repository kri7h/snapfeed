require('dotenv').config()
const app=require('./src/app');
const connectDB = require('./src/dB/db');
const monoogse = require('./src/dB/db');
connectDB()
app.listen(3000,(req,res)=>{
    console.log("server is started on port 3000"); 
})
