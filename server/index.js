import express from 'express'
import cors from 'cors'
import mysql from 'mysql'
import session from 'express-session'
import cookieParser from 'cookie-parser'
import bodyParser from 'body-parser'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
dotenv.config();


const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({
    origin: "https://skillsbridge-web.onrender.com",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))
app.use(cookieParser());
app.use(bodyParser.json());
app.use(express.json());
app.use(session({
    secret: process.env.SECRET ||'secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 1000*60*60*24
    }
}))

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER ||"root",
    password: process.env.DB_PASSWORD ||"",
    database: process.env.DB_NAME ||"skillsbridge",
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    waitForConnections: true,
    connectionLimit: 4,
    queueLimit: 0
})
const uploadDir = path.join(process.cwd(), 'uploads')
if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
    destination:(req, file, cb) =>{
        cb(null, uploadDir)
    },
    filename: (req,file, cb)=>{
        cb(null, Date.now() + '-' + file.originalname)
    }
})
const upload = multer({storage: storage})

app.use('/uploads', express.static(uploadDir))

app.get('/', (req,res)=>{
    if(req.session.name){
        return res.status(200).json({valid: true, name: req.session.name, id: req.session.id})
    }
    else{
        return res.status(200).json({valid: false})
    }
})
app.post('/logout', (req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            console.log(err)
            return res.status(500).json({message: "Logout Failed"})
        }
        else{
            res.clearCookie("connect.sid")
            return res.status(200).json("Logout successfully")
        }
    })
    
})
app.post('/register', upload.single('image'), async (req,res)=>{
    const image = req.file ? req.file.filename: null;
    const sql = "INSERT INTO users(`name`,`email`,`password`,`phone`,`profile_image`,`description`) VALUES(?)";
    const hashedPassword = await bcrypt.hash(req.body.password, 10)
    const values = [
        req.body.name,
        req.body.email,
        hashedPassword,
        req.body.phone,
        image,
        req.body.description || 'no description yet'
    ]
    db.query(sql, [values], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.post('/login', (req,res)=>{
    const sql = "SELECT * FROM users WHERE `email`=?";
    const values = [
        req.body.email
    ]
    db.query(sql, values, async (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            const isMatch = await bcrypt.compare(req.body.password, data[0].password);
            if(isMatch){
            req.session.name = data[0].name
            return res.status(200).json({status: "Success", name: data[0].name, id: data[0].id})
            }
            else{
                return res.status(200).json({status: "Fail"})
            }
        }
        else{
            return res.status(200).json({status: "Fail"})
        }
    })
})

app.get('/users/:id', (req,res)=>{
    const userID = req.params.id;
    const sql = "SELECT id,name FROM users WHERE `id`=?"
    db.query(sql, userID, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error");
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
    })
})


app.get('/person/:id', (req,res)=>{
    const personID = req.params.id;
    const sql = "SELECT * FROM users WHERE `id`=?"
    db.query(sql,personID,(err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error");
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
    })
})

app.get('/categories', (req,res)=>{
    const sql = "SELECT * FROM categories"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json("Failed to fetch data!")
        }
    })
})

app.post('/skills', upload.single('image'), (req,res)=>{
    const image = req.file ? req.file.filename : null;
    const sql = "INSERT INTO skills(`user_id`,`category_id`,`title`,`description`,`image`,`contact_phone`,`contact_email`,`location`,`status`,`skill_id`)VALUES(?,?,?,?,?,?,?,?,?,?)"
    const values = [
        req.body.user_id,
        req.body.category_id,
        req.body.title,
        req.body.description,
        image,
        req.body.phone,
        req.body.email,
        req.body.location,
        req.body.status,
        req.body.skill_id || 0
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.get('/fetch-skills', (req,res)=>{
    const sql = "SELECT skills.id AS skills_id,skills.title,skills.description,skills.image,skills.location,skills.contact_phone,skills.contact_email,skills.status,categories.id AS category_id, categories.name AS category_name,users.id AS user_id,users.name AS user_name FROM skills LEFT JOIN categories ON skills.category_id = categories.id LEFT JOIN users ON skills.user_id = users.id"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json(err)
        }
        if(data.length >= 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({message: "Failed to fetch data"})
        }
    })
})

app.get('/details/:id', (req,res)=>{
    const DetailID = req.params.id
    const sql = "SELECT skills.id AS skills_id,skills.title,skills.description,skills.image,skills.location,skills.contact_phone,skills.contact_email,skills.status,categories.id AS category_id, categories.name AS category_name,users.id AS user_id,users.name AS user_name FROM skills LEFT JOIN categories ON skills.category_id = categories.id LEFT JOIN users ON skills.user_id = users.id WHERE skills.id = ?"
    db.query(sql, [DetailID], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json(err)
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({message: "Failed to fetch data"})
        }
    })
})

app.get('/myskills/:id', (req,res)=>{
    const UserID = req.params.id
    const sql = "SELECT skills.id AS skills_id,skills.title,skills.description,skills.image,skills.location,skills.contact_phone,skills.contact_email,skills.status,skills.created_at,categories.id AS category_id, categories.name AS category_name,users.id AS user_id,users.name AS user_name FROM skills LEFT JOIN categories ON skills.category_id = categories.id LEFT JOIN users ON skills.user_id = users.id WHERE skills.user_id = ?"
    db.query(sql, [UserID], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json(err)
        }
        if(data.length >= 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({message: "Failed to fetch data"})
        }
    })
})

app.put('/edit/:id', upload.single('image'), (req,res)=>{
    const EditID = req.params.id
    const image = req.file ? req.file.filename : null
    const sql = "UPDATE skills SET `user_id`=?,`category_id`=?,`title`=?,`description`=?,`image`=?,`contact_phone`=?,`contact_email`=?,`location`=?,`status`=? WHERE id = ?"
       const values = [
        req.body.user_id,
        req.body.category_id,
        req.body.title,
        req.body.description,
        image,
        req.body.phone,
        req.body.email,
        req.body.location,
        req.body.status,
        EditID,
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(201).json(data)
    })
})

app.delete('/deleteskill/:id', (req,res)=>{
    const SkillID = req.params.id
    const sql = "DELETE FROM skills WHERE id = ?"
    db.query(sql, [SkillID], (err)=>{
        if(err){
            console.log(err)
            return res.status(400).json({message: err.message})
        }
        return res.status(200).json({message: "Deleted Successfully"})
    })
})

app.put('/editprofile/:id', upload.single('image'), (req,res)=>{
    const image = req.file ? req.file.filename : null;
    const ProfileID = req.params.id;
    const sql = "UPDATE users SET `name`=?,`email`=?,`password`=?,`phone`=?,`profile_image`=? WHERE id = ?"
    const values = [
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.phone,
        image,
        ProfileID
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(400).json({message: err.message})
        }
        return res.status(201).json(data)
    })
})
app.listen(PORT, ()=>{console.log(`Server running on port ${PORT}`)})