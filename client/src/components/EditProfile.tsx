import { useEffect, useState } from "react"
import Navbar from "../Navbar"
import logo_icon from '../assets/skills.png'
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"


const EditProfile =() => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [values, setValues] = useState({
     name: "",
    email: "",
    password: "",
    phone: "",
    image: null,
    })
    const handleChange = (e: any) => {
     if(e.target.files){
      setValues(prev=>({...prev, [e.target.name]: e.target.files[0]}))
    }else{
      setValues(prev=>({...prev, [e.target.name]: e.target.value}))
    }
    }
    const handleSubmit = (e: any) => {
    e.preventDefault();
    const formData = new FormData()
     formData.append('name', values.name)
    formData.append('email', values.email)
    formData.append('password', values.password)
    formData.append('phone', values.phone)
    if(values.image){
       formData.append('image', values.image)
    }

    axios.put(`https://skillsbridge-backend-pysy.onrender.com/editprofile/${id}`, formData)
    .then((res: any)=>{
        navigate('/explore')
    })
    .catch((err: any)=>console.log(err))

    }
    useEffect(()=>{
     axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +id)
  .then((res: any)=>{
    const data = res.data[0]
    setValues({
     name: data.name,
    email: data.email,
    password: data.password,
    phone: data.phone,
    image: null,
    })
  })
  .catch((err: any)=>console.log(err))
    },[id])
  return (
    <div>
       <div className='min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]'>
    <div className='fixed top-0 right-0 left-0 z-50'>
      <Navbar/>
      </div>
      <main className="lg:py-24 sm:py-24 py-24 sm:pl-24 ">
        <div className=" grid z-1 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-6 rounded-2xl w-full lg:w-115 sm:w-106 lg:ml-120">
          <img src={logo_icon} alt="" className="lg:w-50 sm:w-70 w-70"/>
          <h1 className="lg:text-3xl font-bold text-slate-600 sm:text-4xl text-4xl">Edit Profile 📝</h1><br /><hr />
          <form action="" onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-3 mt-2 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">UserName:</label>
              <input type="text" placeholder="John Doe" name="name" value={values.name} onChange={handleChange} className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Email:</label>
              <input type="email" placeholder="sarahjenkins@gmail.com" value={values.email} name="email" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Password:</label>
              <input type="password" placeholder="password" value={values.password} name="password" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Phone:</label>
              <input type="number" placeholder="0712 345 678" value={values.phone} name="phone" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Profile Picture:</label>
              <input type="file" placeholder="John Doe" name="image" onChange={handleChange}  className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
            </div>
            <button type="submit"  className="lg:w-96 sm:w-96 w-full p-2 rounded-lg bg-green-400">Edit Profile</button>
          </form>

    </div>
    </main>
    </div>
    </div>
  )
}

export default EditProfile
