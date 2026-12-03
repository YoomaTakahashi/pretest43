require('dotenv').config({path:'.env'})
const cors = require('cors')
const express = require('express')
const fileUp = require('express-fileupload')
const path = require('path')
const app = express()

app.use(cors({
    origin:'http://localhost:3000',
    credentials: true
}))
app.use(express.json())
app.use(fileUp())
app.use('/uploads',express.static(path.join(__dirname,'./uploads')))

<<<<<<< HEAD
const auth = require('./routes/auth')
app.use('/api/auth',auth)
=======
//------------------------------------------------------------------global-api-------------------------------------------------------------------\\

const profile = require('./routes/profile')
app.use('/api/profile',profile)

//------------------------------------------------------------------staff-api-------------------------------------------------------------------\\
//------------------------------------------------------------------eva-api-------------------------------------------------------------------\\
//------------------------------------------------------------------commit-api-------------------------------------------------------------------\\
>>>>>>> 2428ff920a0b77511d8ea65f036aa68fe6fcdfd4

app.use((req,res)=> res.status(404).json({message:"Route Not Found"}))
app.listen(3001,()=>{
    console.log("Server Running on Port 3001");
    
})