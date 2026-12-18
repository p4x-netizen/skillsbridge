import { useEffect, useState } from "react"
import BottomBar from "./BottomBar"
import axios from "axios"
import DashsideBar from "./DashsideBar"
import Navbar from "../Navbar"
import plane_icon from '../assets/paper_plane.png'
import { useNavigate, useParams } from "react-router-dom"
import { Send } from "lucide-react"


const EditPost = () => {
    type Category = {
    id: string,
    name: string
  }
    type User = {
    id: string
  }
  type Skill = {
    category_id: string,
    title: string,
    description: string,
    category_name: string,
    contact_phone: number,
    contact_email: string,
    location: string,
    status: string
  }
  const {id} = useParams();
  const [categories, setCategories] = useState<Category[]>([])
  const [person, setPerson] = useState<User | null>(null)
  const [skill,setSkill] = useState<any>([])
  const navigate = useNavigate();
  const [values,setValues] = useState({
     user_id: "",
    category_id: "",
    title: "",
    description: "",
    image: null,
    phone: "",
    email: "",
    location: "",
    status: ""
  })
  const handleChange = (e: any) =>{
    if(e.target.files){
      setValues(prev=>({...prev,[e.target.name]:e.target.files[0]}))
    }
    else{
      setValues(prev=>({...prev,[e.target.name]:e.target.value}))
    }
  }

    const handleSubmit = (e: any) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append('user_id', String(person?.id ?? ""))
    formData.append('category_id', values.category_id)
    formData.append('title', values.title)
    formData.append('description', values.description)
    if(values.image){
      formData.append('image', values.image)
    }
    formData.append('phone', values.phone)
    formData.append('email', values.email)
    formData.append('location', values.location)
    formData.append('status', values.status)

    console.log("sending", values)

    axios.put(`https://skillsbridge-backend-pysy.onrender.com/edit/${id}`, formData)
    .then((res: any)=>{
      navigate('/explore')
    })
    .catch((err: any)=>console.log(err))
  }
  useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/details/' +id)
    .then((res: any)=>{   
      const data = res.data[0]
      setValues({
     user_id: data.user_id,
    category_id: data.category_id,
    title: data.title,
    description: data.description,
    image: null,
    phone: data.contact_phone,
    email: data.contact_email,
    location: data.location,
    status: data.status
      })
    })
    .catch((err: any)=> console.log(err))
  },[id])

    useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/categories')
    .then((res: any)=>{
        setCategories(res.data)
    })
    .catch((err: any)=>console.log(err))
  })
const isLoggedIn = localStorage.getItem('userID');
 useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setPerson(res.data[0])
  })
  .catch((err: any)=>console.log(err))
},[isLoggedIn])
  return (
    <div>
      <div className='min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]'>
      <div className="fixed top-0 left-0 lg:block hidden">
        <DashsideBar/>
      </div>
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden block">
        <Navbar/>
      </div> 
      <div className="RightBar lg:ml-80 ml-0 lg:py-8 sm:py-24 py-24 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold lg:w-292 sm:w-full  flex-col items-center justify-center">
      <div className=" flex items-center justify-center  lg:px-3 px-0 rounded-2xl lg:w-295 lg:py-4 sm:py-6 py-6 sm:w-full w-full lg:text-start text-center">
      <div className="lg:text-start text-center sm:text-center lg:flex lg:items-center lg:justify-between">
        <div>
      <h1 className="lg:text-4xl sm:text-5xl text-4xl">Edit Skill</h1>
      <p className="lg:text-xl text-zinc-600 text-xl ml">Share what you can do with the community</p>
      </div>
      <div className='lg:block sm:hidden hidden lg:ml-24'>
        <img src={plane_icon} alt="" className='w-50'/>
      </div>
      </div>  
      </div> 
      <div className='flex items-center justify-center  lg:px-3 px-0 rounded-2xl lg:ml-56 lg:py-4 sm:py-6 py-6 sm:w-full w-full lg:text-start text-center bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold lg:w-200'>
        <form action="" onSubmit={handleSubmit} encType='multipart/form-data'>
          <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">User_ID:</label>
              <input type="text" placeholder="0" name="user_id" onChange={handleChange} value={person?.id} readOnly className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
             <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Category:</label>
             <select name="category_id" value={values.category_id} id="" onChange={handleChange} className='lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0'>
                <option value="">Select Category</option>
                {
                  categories.map((category)=>(
                    <option value={category.id} key={category.id}>
                        {category.name}
                    </option>
                  ))
                }
             </select>
          </div>
           <div className="mb-3 grid">
              <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Title:</label>
              <input type="text" placeholder="Javascript Mastery" name="title" value={values.title} onChange={handleChange}  className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Description:</label>
            <textarea name="description" id="" value={values.description} placeholder='Share your skills...' onChange={handleChange} className='lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0'></textarea>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Image:</label>
            <input type="file"  name="image" onChange={handleChange}  className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Contact_Phone:</label>
             <input type="number" value={values.phone} name="phone" onChange={handleChange} placeholder='0712 345 678'  className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Contact_Email:</label>
            <input type="email" value={values.email}  name="email" onChange={handleChange} placeholder='sarahjenkins@gmail.com'  className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Location:</label>
            <input type="text" value={values.location} name="location" onChange={handleChange} placeholder='Nairobi'  className="lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0"/>
          </div>
          <div className="mb-3 grid">
            <label htmlFor="" className="text-zinc-500 lg:text-2xl text-3xl">Status:</label>
            <select name="status" value={values.status} id="" className='lg:w-120 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0' onChange={handleChange}>
              <option value="">Select post Status</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
          <button type="submit" className="lg:w-120 sm:w-96 w-full p-2 rounded-lg bg-green-400 flex items-center justify-center gap-3 font-bold text-white"><Send/>Publish Skill</button>
        </form>
      </div>
    </div>
      <div className="fixed bottom-0 left-0 right-0 lg:hidden sm:block block z-50">
        <BottomBar/>
      </div>
    </div>
    </div>
  )
}

export default EditPost
