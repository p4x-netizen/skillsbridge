import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import Navbar from "./Navbar"
import logo_icon from './assets/skills.png'
import axios from 'axios'
import { useNavigate, useParams } from "react-router-dom"
import {Link } from 'react-router-dom'


const Login = () => {
  axios.defaults.withCredentials = true;
  const [name, setName] = useState<string>("");
  const [user,setUser] = useState<any>([])
  const [values, setValues] = useState<{}>({
    email: "",
    password: "",
  })
  const navigate = useNavigate();
  const handleChange = (e: ChangeEvent<HTMLInputElement>)=>{
    setValues(prev=>({...prev,[e.target.name]:e.target.value}))
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    axios.post("https://skillsbridge-backend-pysy.onrender.com/login", values)
    .then((res: any)=>{
      if(res.data.status === "Success"){
        localStorage.setItem('userID', res.data.id);
        navigate('/explore')
      }
      else{
        alert("Incorrect Email or Password!")
      }
    })
    .catch(err=>console.log(err))
  }
  const isLoggedIn = localStorage.getItem('userID');
  useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setUser(res.data[0])
  })
  .catch((err: any)=>console.log(err))
})
  useEffect(()=>{
    axios.get("https://skillsbridge-backend-pysy.onrender.com/")
    .then((res: any)=>{
      if(res.data.valid){
        setName(res.data.name);
        navigate('/explore')
      }
      else(
        navigate('/login')
      )
    })
  },[navigate])
  return (
    <div className="min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]">
       <div className='fixed top-0 right-0 left-0 z-50'>
      <Navbar/>
      </div>
      <main className="lg:py-24 sm:py-24 py-24 sm:pl-24">
      <div className="grid z-1 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-6 rounded-2xl w-full lg:w-115 sm:w-106 lg:ml-120">
        <img src={logo_icon} alt="" className="lg:w-50 sm:w-70 w-70"/>
        <h1 className="lg:text-3xl font-bold text-slate-600 sm:text-4xl text-4xl">Welcome 👋</h1><br /><hr />
        <form action="" onSubmit={handleSubmit}>
           <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Email:</label>
              <input type="email" placeholder="sarahjenkins@gmail.com" name="email" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Password:</label>
              <input type="password" placeholder="password" name="password" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <button type="submit" className="lg:w-96 sm:w-96 w-full p-2 rounded-lg bg-green-400">Login</button>
        </form>
        <p className="text-slate-400 lg:text-2xl text-2xl">Dont have an account?  <Link to="/register" className="decoration-1 text-black">Create Account</Link></p>
      </div>
      </main>
    </div>
  )
}

export default Login
