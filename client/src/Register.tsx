import Navbar from "./Navbar"
import {useEffect, useState, type ChangeEvent, type FormEvent, type JSX} from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom"
import logo_icon from './assets/skills.png'
import {toast,Toaster} from 'react-hot-toast'




const Register = ():JSX.Element => {
  const [name,setName] = useState<string>("");
  axios.defaults.withCredentials = true;
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    image: null,
  })
  const navigate = useNavigate();
  const handleChange = (e: any)=>{
    if(e.target.files){
      setValues(prev=>({...prev, [e.target.name]: e.target.files[0]}))
    }else{
      setValues(prev=>({...prev, [e.target.name]: e.target.value}))
    }
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault();
    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('email', values.email)
    formData.append('password', values.password)
    formData.append('phone', values.phone)
    if(values.image){
       formData.append('image', values.image)
    }
    axios.post('https://skillsbridge-backend-pysy.onrender.com/register', formData)
    .then((res: any)=>{
      navigate('/login')
    })
    .catch((err: any)=>console.log(err))
  }
    useEffect(()=>{
    axios.get("https://skillsbridge-backend-pysy.onrender.com/")
    .then((res: any)=>{
      if(res.data.valid){
        setName(name);
        navigate('/explore')
      }
      else(
        navigate('/register')
      )
    })
  },[navigate])
  const HotToast = () =>{
    toast.success('Registration Done Successfully!!')
  }
  return (
    <div className='min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]'>
    <div className='fixed top-0 right-0 left-0 z-50'>
      <Navbar/>
      </div>
      <main className="lg:py-24 sm:py-24 py-24 sm:pl-24 ">
        <div className=" grid z-1 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-6 rounded-2xl w-full lg:w-115 sm:w-106 lg:ml-120">
          <img src={logo_icon} alt="" className="lg:w-50 sm:w-70 w-70"/>
          <h1 className="lg:text-3xl font-bold text-slate-600 sm:text-4xl text-4xl">Welcome 👋</h1><br /><hr />
          <form action="" onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-3 mt-2 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">UserName:</label>
              <input type="text" placeholder="John Doe" name="name" onChange={handleChange} className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Email:</label>
              <input type="email" placeholder="sarahjenkins@gmail.com" name="email" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Password:</label>
              <input type="password" placeholder="password" name="password" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Phone:</label>
              <input type="number" placeholder="0712 345 678" name="phone" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Profile Picture:</label>
              <input type="file" placeholder="John Doe" name="image" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <button type="submit" onClick={HotToast} className="lg:w-96 sm:w-96 w-full p-2 rounded-lg bg-green-400">Register</button>
          </form>
          <p className="text-slate-400 lg:text-2xl text-2xl">Have an account?  <Link to="/login" className="decoration-1 text-black">Login</Link></p>
        </div>
      </main>
    </div>
  )
}

export default Register
