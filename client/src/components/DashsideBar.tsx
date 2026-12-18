import {useEffect, useState, type JSX} from 'react'
import logo_icon from '../assets/skills.png'
import type { Person } from '../Types'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import {ChartArea,PlusCircleIcon,User,LogOutIcon,ArrowLeft} from 'lucide-react'


const DashsideBar = ():JSX.Element => {
    const [user, setUser] = useState<Person[]>([]);
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem('userID');
 useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setUser(res.data)
  })
  .catch((err: any)=>console.log(err))
})
const handleLogOut = ()=>{
    axios.post('https://skillsbridge-backend-pysy.onrender.com/logout')
    .then((res: any)=>{
        navigate('/login')
    })
    .catch((err: any)=>console.log(err))
}
  return (
    <div className=' bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-6 w-70 h-screen'>
      <div className="logo">
        <img src={logo_icon} alt="" className='w-50'/>
      </div>
      <div className="side-links mt-3 flex flex-col">
        {
            user.map((user)=>(
                <Link to={`/dashboard/${user.id}`} key={user.id} className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><ChartArea/>DashBoard</Link>
            ))
        }
        <Link to="/post" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><PlusCircleIcon/>Create Post</Link>
        <Link to="#" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><User/>My Skills</Link>
        <Link to="/explore" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><ArrowLeft/>Back</Link>
        <button onClick={handleLogOut} className='flex  gap-3 items-center justify-center mt-85 bg-green-400 text-white p-2 rounded-2xl text-center '>LogOut <LogOutIcon/></button>
      </div>
      <div>
        {
            user.map((user)=>(
                <div key={user.id} className='flex items-center justify-between mt-5'>
                <h1>{user.name}</h1>
                <img src={`https://skillsbridge-backend-pysy.onrender.com/uploads/${user.profile_image}`} alt="" className='w-11 h-11 rounded-full'/>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default DashsideBar
