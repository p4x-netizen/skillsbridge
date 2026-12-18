import {useEffect, useState, type JSX} from 'react'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'


const SideBar = ():JSX.Element => {
    type Category={
        _id: string,
        name: string,
}
  type User = {
    id: string;
    name: string;
  }
    const [data,setData] = useState<Category[]>([])
    const [dash, setDash]= useState<User[]>([])
    const navigate = useNavigate();
    const {id} = useParams();
    useEffect(()=>{
        axios.get('https://skillsbridge-backend-pysy.onrender.com/categories')
        .then((res: any)=>{
            setData(res.data)
        })
        .catch((err: any)=>console.log(err))

    },[])
     const handleLogout = ()=>{
    axios.post('https://skillsbridge-backend-pysy.onrender.com/logout')
    .then((res: any)=>{
      navigate('/login')
    })
    .catch((err: any)=>console.log(err))
  }
   useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/users/' +id)
    .then((res: any)=>{
      console.log("API RESPONSE:", res.data)
      setDash(res.data)
    })
    .catch((err: any)=>console.log(err))
  },[id])
  return (
    <div className='bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-5 rounded-2xl sm:hidden hidden lg:block w-72'>
      <h1 className='text-3xl text-slate-600 '>Categories</h1><hr className='bg-slate-400'/>
      {
        data.map((data, index: number)=>(
            <div key={index}>
            <h2 className='text-black text-2xl'>{data.name}</h2>
            </div>
        ))
      }
      <div className='mt-4 flex gap-2'>
        <button className='p-2 bg-green-400 rounded-2xl w-[40%] text-white cursor-pointer' onClick={handleLogout}>Log Out</button>
        <div>
          {
            dash.map((dash)=>(
             <Link key={dash.id} to={`/dashboard/${dash.id}`}><button className='p-2 bg-green-400 rounded-2xl w-full text-white cursor-pointer'>Profile</button></Link>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default SideBar
