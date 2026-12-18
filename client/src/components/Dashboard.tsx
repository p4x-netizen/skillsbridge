import { useEffect, useState, } from "react"
import axios from 'axios'
import { Link, useNavigate, useParams } from "react-router-dom";
import DashsideBar from "./DashsideBar";
import type { Person } from "../Types";
import Navbar from "../Navbar";
import BottomBar from "./BottomBar";
import { Brain, Pen, Trash } from "lucide-react";
import moment from 'moment'
import {motion} from 'framer-motion'


const Dashboard = () => {
  const {id} = useParams();
    type User = {
    id: string;
    name: string;
  }
  const [name,setName] = useState<string>('');
  const [user, setUser]= useState<User[]>([])
  const [person, setPerson] = useState<Person[]>([])
  const [skills, setSkills] = useState<any>([])
    const navigate = useNavigate();
const isLoggedIn = localStorage.getItem('userID');
 useEffect(()=>{
  axios.get('https://skillsbridge-backend-pysy.onrender.com/person/' +isLoggedIn)
  .then((res: any)=>{
    setPerson(res.data)
  })
  .catch((err: any)=>console.log(err))
})
      useEffect(()=>{
    axios.get("https://skillsbridge-backend-pysy.onrender.com/")
    .then((res: any)=>{
      if(res.data.valid){
        setName(res.data.name);
      }
    })
  },[navigate])
  
  useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/users/' +id)
    .then((res: any)=>{
      setUser(res.data)
    })
    .catch((err: any)=>console.log(err))
  },[id])

  useEffect(()=>{
    axios.get('https://skillsbridge-backend-pysy.onrender.com/myskills/' +id)
    .then((res: any)=>{
      console.log(res.data)
      setSkills(res.data)
    })
    .catch((err: any)=> console.log(err))
  },[id])

  const totalSkills = skills.length;
  return (
    <div className="min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]">
      <div className="fixed top-0 left-0 lg:block hidden">
        <DashsideBar/>
      </div>
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden block">
        <Navbar/>
      </div>
      <div className="RightBar lg:ml-80 ml-0 lg:py-8 sm:py-24 py-24 ">
      <div className=" flex items-center justify-between bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold lg:px-3 px-0 lg:rounded-2xl lg:w-295 lg:py-4 sm:py-6 py-6 sm:w-full w-full lg:text-start text-center">
      <div className="lg:text-start text-center sm:text-center">
      <h1 className="lg:text-4xl sm:text-5xl text-4xl">
        {"welcome back,".split("").map((word: any, i: any)=>(
          <motion.span
          initial={{y: 20, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          transition={{delay: 0.3 + i * 0.08, duration: 0.4}}
          >
            {word}
          </motion.span>
        ))}
        
         <span className="text-green-400">{name.split("").map((word: any, i: any)=>(
          <motion.span
          initial={{y: 20, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          transition={{delay: 0.3 + i * 0.08, duration: 0.4}}
          >
            {word}
          </motion.span>
         ))
          }</span>!</h1>
      <p className="lg:text-2xl text-zinc-600 text-xl ml">Here's happening with your account today!!</p>
      </div>
      <div className="lg:block sm:hidden hidden">
        {
          person.map((person)=>(
            <img src={`https://skillsbridge-backend-pysy.onrender.com/uploads/${person.profile_image}`} alt="" key={person.id} className='w-11 h-11 rounded-full'/>
          ))
        }
      </div>
      </div>
              <div className="lg:flex items-center lg:gap-9 grid gap-4">
                  <motion.div  className="mt-4 post-card lg:w-90 lg:h-40 w-[90%] lg:ml-0 ml-4 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-center  font-bold p-4 rounded-2xl"
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                  }}
                  whileTap={{
                    scale: 0.97
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 15
                  }}
                  >
                  <h1><Brain size={45} className="text-green-400"/></h1>
                  <p className="font-bold text-4xl">Total Skills:</p>
                  <h2 className="text-3xl text-slate-600">{totalSkills}</h2>
                  </motion.div>
                    <motion.div className="quick-actions gap-2 lg:ml-40 mt-6 grid lg:w-90 lg:h-40 w-[90%] ml-4 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg   font-bold p-4 rounded-2xl"
                    whileHover={{
                      y: -10,
                      scale: 1.03
                    }}
                    whileTap={{
                      scale: 0.97
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15
                    }}
                    >
                    <h1 className="text-4xl text-black font-bold">Quick Actions</h1>
                    {
                      person.map((person: any)=>(  
                    <Link to={`/profile/${person.id}`} key={person.id} ><button className='bg-green-400 outline-green-400 p-2 rounded-lg lg:w-42 w-[90%] lg:ml-16 ml-8 cursor-pointer text-white hover:bg-white hover:text-green-400 flex gap-2.5 text-center items-center justify-center'><Pen/> Edit Profile</button></Link>
                      ))
                  }
                  </motion.div>
              </div>    
              <div className="mt-14">
                  <div className="flex gap-4 items-center justify-between">
                  <h1 className="text-3xl text-black font-bold">Recent Skills</h1>
                  <Link to="#" className="text-green-400 text-2xl mr-4">View All</Link>
                  </div>
                  <div className="">
                  {
                   skills.map((skill: any)=>(
            
                  <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-0 mt-4">
                    <motion.img src={`https://skillsbridge-backend-pysy.onrender.com/uploads/${skill.image}`} alt="" width={450} height={450} className="rounded-xl  lg:ml-0 w-100 ml-5"
                             initial={{filter: "blur(12px)"}}
                            animate={{filter: "blur(0px)"}}
                            transition={{duration: 1}}
                    />
                    <div className="lg:text-start text-center">
                      <h1 className="lg:text-5xl text-4xl font-bold">{skill.category_name}</h1>
                      <button className=' bg-green-400 py-0 px-1 rounded text-white mt-3'>{skill.status}</button>
                      <div>
                        <h1>Posted {moment(skill.created_at).fromNow()}</h1>
                      </div>
                      <div className="lg:flex gap-3 mt-5 grid">
                      <Link to={`/edit/${skill.skills_id}`} ><motion.button className='bg-[#ffff] outline-green-400 p-2 rounded-lg lg:w-32 w-[90%] lg:ml-0 ml-8 cursor-pointer text-slate-700 hover:bg-green-400 hover:text-white font-bold flex gap-2.5 text-center items-center justify-center'
                      whileHover={{
                        y: -10,
                        scale: 1.03
                      }}
                      whileTap={{scale: 0.97}}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15
                      }}
                      ><Pen/> Edit Skill</motion.button></Link>
                      <Link to={`/deleteskill/${skill.skills_id}`} ><motion.button className='bg-red-400 outline-green-400 p-2 rounded-lg lg:w-32 w-[90%] lg:ml-0 ml-8 cursor-pointer text-white hover:bg-white hover:text-red-400 font-bold flex gap-2.5 text-center items-center justify-center'
                       whileHover={{
                        y: -10,
                        scale: 1.03
                      }}
                      whileTap={{scale: 0.97}}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15
                      }}
                      ><Trash/> Delete</motion.button></Link>
                      </div>
                  </div>
                  </div>
                  ))
                  }
              
           </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 lg:hidden sm:block block z-50">
        <BottomBar/>
      </div>
  </div>
  </div>
  )
}

export default Dashboard
