import { useEffect, useState } from "react"
import Navbar from "../Navbar"
import axios from 'axios'
import { useNavigate, useParams,Link } from "react-router-dom";
import SideBar from "./SideBar";
import type { Person } from "../Types";
import BottomBar from "./BottomBar";
import Footer from "./Footer";
import { MapPin, Opacity } from "lucide-react";
import {motion} from 'framer-motion'


const Explore = () => {

  const {id} = useParams();
  const [user, setUser] = useState<Person[]>([]);
  const [name,setName] = useState<string>("");
  const [data, setData] = useState<any>([])
  const navigate = useNavigate();
 
  useEffect(()=>{
    axios.get("https://skillsbridge-backend-pysy.onrender.com/")
    .then((res: any)=>{
      if(res.data.valid){
        setName(res.data.name);
      }
      else(
        navigate('/login')
      )
    })
  },[navigate])
  const isLoggedIn = localStorage.getItem('userID')
useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setUser(res.data)
  })
  .catch((err: any)=>console.log(err))
})

useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/fetch-skills')
  .then((res: any)=>{
    setData(res.data)
  })
  .catch((err: any)=>console.log(err))
})
  return (
    <div className="min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]">
      <div className='fixed top-0 right-0 left-0 z-50'>
      <Navbar/>
      </div>
      <main className="py-24">
        <div className=" grid items-center justify-center  bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-boldlg:px-3 px-0 rounded-2xl lg:w-full py-4 sm:w-full w-full text-center">
          <h1 className="lg:text-8xl sm:text-3xl text-4xl font-bold text-slate-600">{"Welcome".split("").map((word: any, i: any)=>(
            <motion.span
            key={i}
            initial={{y: 20, opacity: 0}}
            animate={{y:0, opacity: 1}}
            transition={{delay: 0.3 + i * 0.08, duration: 0.4}}
            >
              {word}
            </motion.span>
          ))} <span className="text-green-400">{(name).split("").map((word: any, i: any)=>(
            <motion.span
            key={i}
            initial={{y: 20, opacity: 0}}
            animate={{y:0, opacity: 1}}
            transition={{delay: 0.3 + i * 0.08, duration: 0.4}}
            >
              {word}
            </motion.span>
          ))}</span>!</h1>
          <h1 className="lg:text-6xl sm:text-2xl text-3xl font-bold text-slate-500">Explore Skills</h1>
          <p className="lg:text-4xl sm:text-xl  text-sm mt-3 ">Discover Amazing Skills from our Community!</p>
          <div className="mt-5 lg:flex lg:ml-36">
            <input type="search" placeholder="Search for skills..." required className="lg:w-96 sm:w-96 w-full border-b border-b-slate-500 outline-0 p-2"/>
            <button className="bg-green-400 text-white outline-0 lg:w-32 sm:w-full w-full sm:mt-4 lg:mt-0 mt-4 rounded-2xl cursor-pointer lg:ml-3 sm:right-3 p-2">Search</button>
          </div>
        </div>
        <div className="mt-5 lg:grid-cols-2 sm:grid-cols-1 grid-cols-1">
         
          <div className=" sm:ml-0 ml-0">
              <div className="bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800 flex justify-between  font-bold p-3 rounded-2xl lg:w-352 lg:ml-14 sm:w-full w-full">
                  <h1>Skills Found</h1>
                  {
                    user.map((user)=>(
                      <div key={user.id}>
                          <Link to={`/dashboard/${user.id}`} className="lg:text-xl sm:text-xl text-lg text-slate-800 hover:text-green-400">Add Post+</Link>
                      </div>
                    ))
                  }
              </div>
          </div>
        </div>

        <motion.div className="mt-6 lg:ml-29 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 lg:gap-28 lg:mr-29"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {transition: {staggerChildren: 0.15}}
        }}
        
        >
          {
            data.map((data: any)=>(
              <motion.div className="post-card lg:w-90 lg:h-80 w-full bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold p-0 rounded-2xl" key={data.skills_id}
              variants={{
                hidden: {rotateY: 90, opacity: 0},
                show: {rotateY: 0, opacity: 1, transition: {duration: 0.6}}
              }}
              >
                <div>
                  <img src={`https://skillsbridge-backend-pysy.onrender.com/uploads/${data.image}`} alt="" className="lg:w-90 lg:h-43 w-full rounded-2xl"/>
                </div>
                <div className="ml-4">
                  <h1 className="text-3xl">{data.category_name}</h1>
                  <p className="text-slate-500 text-sm">By {data.user_name}</p>
                  <p className="text-slate-500 text-sm flex gap-1"><MapPin size={20}/>{data.location}</p>
                  <button className="bg-green-400 p-0.5 rounded text-white">{data.status}</button>
                </div>
                <div className="flex  items-center justify-end mr-3 mb-3">
                  <Link to={`/viewdetails/${data.skills_id}`} className="text-green-400">View Details</Link>
                </div>
              </motion.div>
            ))
          }
        </motion.div>
      </main>
       <div className="footer bottom-0 left-0 right-0 lg:block sm:hidden hidden z-50">
          <Footer/>
        </div>
       <div className="fixed bottom-0 left-0 right-0 lg:hidden sm:block block z-50">
        <BottomBar/>
      </div>
    </div>
  )
}

export default Explore
