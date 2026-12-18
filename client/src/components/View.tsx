import axios from 'axios'
import { useEffect, useState } from 'react'
import Navbar from '../Navbar'
import { useParams } from 'react-router-dom'
import { MapPin, Phone, User } from 'lucide-react'
import { BiEnvelope } from 'react-icons/bi'
import {motion} from 'framer-motion'
import BottomBar from './BottomBar'

const View = () => {
    const {id} = useParams();
    const [data, setData] = useState<any>([]);
    useEffect(()=>{
        axios.get('https://skillsbridge-backend-pysy.onrender.com/details/' +id)
        .then((res: any)=>{
            setData(res.data)
        })
        .catch((err: any)=>console.log(err))
    })
  return (
    <div className='min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]'>
        <div>
            <div className="navbar">
                <Navbar/>
            </div>
            <section>
                {
                    data.map((detail: any)=>(
                        <motion.div key={detail.skills_id} className='grid sm:grid-cols-1 grid-cols-1 lg:grid-cols-2 lg:p-6 mt-7'>
                            <motion.div
                            initial={{filter: "blur(12px)"}}
                            animate={{filter: "blur(0px)"}}
                            transition={{duration: 1}}
                            >
                                <img src={`https://skillsbridge-backend-pysy.onrender.com/uploads/${detail.image}`} alt=""  className='lg:w-180 lg:h-120 rounded-2xl lg:ml-0 w-100 ml-5'/>
                            </motion.div>
                            <motion.div>
                                <div className='flex mt-5'>
                                    <h1 className='lg:text-5xl text-4xl font-bold'>{detail.category_name}</h1>
                                    <button className='ml-14 bg-green-400 py-0 px-1 rounded text-white'>{detail.status}</button>
                                </div>
                                <div className='mt-3'>
                                    <p className='flex gap-3 text-slate-800 font-bold'><User className='text-green-400'/> posted By<span className='text-green-400'>{detail.user_name}</span> .<span className='flex gap-2 text-slate-800'><MapPin className='text-green-400'/>{detail.location}</span></p>
                                </div>
                                <div className='mt-3 text-2xl text-slate-700 '>
                                    {(detail.description).split("").map((word: any, i: any)=>(
                                            <motion.span
                                            key={i}
                                            initial={{y:20, opacity: 0}}
                                            animate={{y: 0, opacity: 1}}
                                            transition={{delay: 0.3 + i * 0.08, duration: 0.4}}
                                            >
                                                {word}
                                            </motion.span>
                                    ))}
                                    </div>
                                <div className='mt-4 post-card lg:w-90 lg:h-40 w-full bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg   font-bold p-4 rounded-2xl'>
                                    <h1 className='font-bold text-2xl'>Contact Information:</h1>
                                    <p className='flex gap-2 text-slate-800 font-bold mt-2 ml-3'><Phone className='text-green-400'/> {detail.contact_phone}</p>
                                    <p className='flex gap-2 text-slate-800 font-bold mt-2 ml-3'><BiEnvelope size={25} className='text-green-400'/> {detail.contact_email}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))
                }

            </section>
        </div>
        <div className="fixed bottom-0 left-0 right-0 lg:hidden sm:block block z-50">
        <BottomBar/>
      </div>
    </div>
  )
}

export default View
