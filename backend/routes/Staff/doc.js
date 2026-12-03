const express = require('express')
const path = require('path')
const uploadDir = path.join(__dirname,'../../uploads/document')
const bc = require('bcrypt')
const db = require('../../db')
const fs = require('fs')
const {verifyToken,requireRole} = require('../../Middleware/authmiddleware')
const router = express.Router()

router.post('/save',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
    try {
        const {name_doc} = req.body
        const pic_user = req.files?.pic_user
        let filename = null
        if(pic_user){
            filename = Date.now() + path.extname(pic_user.name)
            await pic_user.mv(path.join(uploadDir,filename))
        }
        const hash = await bc.hash(form.password,10)
        const [rows] = await db.query(`insert into tb_member(fname,lname,email,username,password,role,pic_user,statusPw) values(?,?,?,?,?,?,?,'n')`,[form.fname,form.lname,form.email,form.username,hash,form.role,filename])
        res.json({rows,message:"regis success"})
    } catch (error) {
        console.error("error regis",error);
        res.status(500).json({message:"Error regis"})
    }
})