import { Link, useNavigate } from 'react-router-dom'
import logo_icon from './assets/skills.png'
import axios from 'axios'
import { useEffect, useState } from 'react';
//import type { Person } from './Types';


const Navbar = () => {
  axios.defaults.withCredentials = true;
  const [name, setName] = useState<string>("");
  const [user,setUser] = useState<any>([])
  const navigate = useNavigate();
 const isLoggedIn = localStorage.getItem('userID');
 useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setUser(res.data[0])
  })
  .catch((err: any)=>console.log(err))
})
  useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/')
    .then((res: any)=>{
      if(res.data.valid){
        setName(name)
      }
    })
    .catch((err: any)=>console.log(err))
  })
  const handleLogout = ()=>{
    axios.post('https://skillsbridge-backend-pysy.onrender.com/logout')
    .then((res: any)=>{
      setUser(null);
      localStorage.removeItem('userID')
      navigate('/login')
    })
    .catch((err: any)=>console.log(err))
  }
  return (
    <div className="flex items-center justify-between bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-1">
      <div className="logo">
        <img src={logo_icon} alt="" className='lg:w-50 sm:w-50 w-50'/>
      </div>
      <div className="nav-links flex items-center gap-3 hidden md:hidden lg:block">
        <Link to="/" className='text-slate-500 hover:text-black'>Home</Link>
        <Link to="/login" className='text-slate-500 ml-4 hover:text-black'>Explore</Link>
        <Link to="/login" className='text-slate-500 ml-4 hover:text-black'>Categories</Link>
        <Link to="/" className='text-slate-500 ml-4 hover:text-black'>About</Link>
      </div>
      <div className="">
        {
          name ? (
            
          <button onClick={handleLogout} className='bg-green-400 outline-green-400 p-2 rounded-lg w-32 cursor-pointer text-white hover:bg-[#ffff] hover:text-slate-700'>Log Out</button>
          )
          :
          (
            <div className='buttons flex gap-3'>
            <Link to="/login" ><button className='bg-[#ffff] outline-green-400 p-2 rounded-lg w-32 cursor-pointer text-slate-700 hover:bg-green-400 hover:text-white hidden sm:hidden lg:block'>Login</button></Link>
            <Link to="/register" ><button className='bg-green-400 outline-green-400 p-2 rounded-lg w-32 cursor-pointer text-white hover:bg-[#ffff] hover:text-slate-700 hidden sm:hidden lg:block'>Register</button></Link>
            <Link to="/register" ><button className='bg-green-400 outline-green-400 p-2 rounded-lg w-32 cursor-pointer text-white hover:bg-[#ffff] hover:text-slate-700 hidden sm:block lg:hidden'>Get Started</button></Link>
            </div>
          )
      }    
       </div>
       {/*isLoggedIn ? 
       (
       <div className='lg:hidden block'>
        <Link to={`/dashboard/${user.id}`} className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><img src={`http://localhost/uploads/${user.profile_image}`} alt="" className='w-11 h-11 rounded-full' /></Link>
       </div>
      ):
      (
      <h1></h1>
      )
    */}
    </div>
  )
}

export default Navbar
