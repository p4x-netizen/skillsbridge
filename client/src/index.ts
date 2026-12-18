/*import multer from 'multer'
import fs from 'fs'
import path from 'path'
import process from 'process'
import express from 'express'

const uploadDir = path.join(process.cwd(), 'uploads')
if(fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null, uploadDir)
    },
    filename: (req,file,cb)=>{
        cb(null, Date.now() + '-' + file.originalname)
    }
})

const upload = multer((storage: Storage))
app.use('/uploads', express.static(uploadDir))*/