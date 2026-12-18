import {useEffect, useState, type JSX} from 'react'
import logo_icon from '../assets/skills.png'
import type { Person } from '../Types'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import {ChartArea,PlusCircleIcon,User,LogOutIcon,ArrowLeft} from 'lucide-react'


const BottomBar = ():JSX.Element => {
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
    <div className=' bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold  w-full py-3'>
      <div className="side-links mt-3 flex gap-0.5 justify-evenly">
        {
            user.map((user)=>(
                <Link to={`/dashboard/${user.id}`} key={user.id} className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><ChartArea/></Link>
            ))
        }
        <Link to="/post" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><PlusCircleIcon/></Link>
        <Link to="/myskills" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><User/></Link>
        <Link to="/explore" className='flex items-center gap-3 text-slate-700 text-2xl hover:text-green-400 mt-3'><ArrowLeft/></Link>
        <button onClick={handleLogOut} className='flex  gap-3 items-center justify-center  bg-green-400 text-white p-2 rounded-2xl text-center '><LogOutIcon/></button>
      </div>
    </div>
  )
}

export default BottomBar
