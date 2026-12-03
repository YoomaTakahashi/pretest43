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
<<<<<<< HEAD
const auth = require('./routes/auth')
app.use('/api/auth',auth)
=======
=======
>>>>>>> 883d763f95cef8c207f43582f0bf71df55e5b694
//------------------------------------------------------------------global-api-------------------------------------------------------------------\\

const profile = require('./routes/profile')
app.use('/api/profile',profile)

<<<<<<< HEAD
//------------------------------------------------------------------staff-api-------------------------------------------------------------------\\
//------------------------------------------------------------------eva-api-------------------------------------------------------------------\\
//------------------------------------------------------------------commit-api-------------------------------------------------------------------\\
>>>>>>> 2428ff920a0b77511d8ea65f036aa68fe6fcdfd4
=======
const auth = require('./routes/auth')
app.use('/api/auth',auth)
//------------------------------------------------------------------staff-api-------------------------------------------------------------------\\
//------------------------------------------------------------------eva-api-------------------------------------------------------------------\\

const selfeva = require('./routes/Eva/selfeva')
app.use('/api/Eva/selfeva',selfeva)

const score_member = require('./routes/Eva/score_member')
app.use('/api/Eva/score_member',score_member)

const score_commit = require('./routes/Eva/score_commit')
app.use('/api/Eva/score_commit',score_commit)

//------------------------------------------------------------------commit-api-------------------------------------------------------------------\\

>>>>>>> 883d763f95cef8c207f43582f0bf71df55e5b694

app.use((req,res)=> res.status(404).json({message:"Route Not Found"}))
app.listen(3001,()=>{
    console.log("Server Running on Port 3001");
    
})