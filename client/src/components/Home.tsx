import {type FC} from 'react'
import Navbar from '../Navbar'
import logo_icon from '../assets/skills.png'
import hero_icon from '../assets/heros.png'
import { Link } from 'react-router-dom'
import { Code, PaintBucket, Camera, Pen, Globe,ArrowRight } from 'lucide-react'
import Footer from './Footer'
import post_icon from '../assets/SkillsBridge Post a New Skill Dashboard.png'
import {motion} from 'framer-motion'
import apple_icon from '../assets/apple-touch-icon.png'



const Home = () => {
  return (
    <div className='min-h-screen w-full bg-[linear-gradient(120deg,#b8f0dc_0%,#eaf5f6_45%,#b9ddf7_100%)]'>
      <div className='fixed top-0 right-0 left-0'>
      <Navbar/>
      </div>

      <section className='lg:py-24 lg:px-4 px-2 py-18  grid lg:grid-cols-2 sm:grid-cols-1 md:grid-cols-1'>
        <div>
          <div className='logo'>
          <img src={logo_icon} alt="" className='lg:w-70 sm:w-75 w-75 '/>
          </div>
          <motion.div className="hero  lg:start"
          initial={{x: -700}}
          animate={{x: 0}}
          transition={{duration: 2}}

          >
            <h1 className='lg:text-8xl font-extrabold text-slate-600 sm:text-6xl text-7xl lg:text-start sm:text-center text-center font-archivo leading-[0.95] tracking-[-0.04em]'>Find People. <br /> <span className='text-green-400'>Discover skills.</span></h1>
          </motion.div>
          <motion.div className="desc mt-3"
           initial={{x: -700}}
          animate={{x: 0}}
          transition={{duration: 2}}
          >
            <p className='lg:text-3xl text-[#2e7d6b] sm:text-2xl lg:text-start sm:text-center text-center font-caveat leading-[0.95] tracking-wide'>Connect with Skilled people in your community. <br /> Share what you can do and find the skills you need.</p>
          </motion.div>
          <motion.div className='lg:flex sm:grid grid gap-3 sm:gap-3  lg:items-center lg:gap-5 lg:mt-3 mt-7'
          initial={{x: -700}}
          animate={{x: 0}}
          transition={{duration: 2}}
          >
        <Link to="/explore" ><button className='bg-[#ffff] outline-green-400 p-2 rounded-lg lg:w-40 sm:w-full w-full cursor-pointer text-slate-700 hover:bg-green-400 hover:text-white'>Explore</button></Link>
        <Link to="/register" ><button className='bg-green-400 outline-green-400 p-2 rounded-lg lg:w-40 sm:w-full w-full cursor-pointer text-white hover:bg-[#ffff] hover:text-slate-700'>Join now</button></Link>
          </motion.div>
        </div>

        <motion.div
           initial={{x: 700}}
          animate={{x: 0}}
          transition={{duration: 2}}
        >
          <img src={hero_icon} alt="" className='lg:mt-0 sm:mt-6 mt-6'/>
        </motion.div>
      </section>

      <section className=''>
        <div className='flex items-center justify-between'>
          <h1 className='lg:text-2xl  text-zinc-500 pl-24 lg:text-start text-start text-3xl'>Popular Categories</h1>
          <h1 className='text-2xl text-green-400 pr-24 hidden lg:block sm:block'>View All </h1>
        </div>
        <motion.div className="cards mt-2 lg:pl-24 sm:pl-4 pl-4 lg:pr-24 sm:pr-4 pr-4 sm:gap-5 flex lg:flex-row sm:grid-cols-2 flex-col"
          initial={{opacity: 0, x: -700}}
          animate={{opacity: 1, x: 0}}
          viewport={{once: false, amount: 0.3}}
          transition={{duration: 2, delay: 0.2}}
        >
          <div className=' mt-3 p-3 bg-white rounded-2xl lg:w-64 w-full sm:w-60  items-center justify-between lg:grid sm:grid sm:text-center flex lg:justify-center'>
            <h1 className='p-3 bg-green-400 rounded-full w-10 h-10 text-center ml-12 flex items-center justify-center'><Code/></h1>
            <h1 className='text-black text-bold text-2xl'>Programming</h1>
            <p className='text-zinc-500 ml-8'>+120 findings</p>
          </div>
           <div className=' mt-3 p-3 bg-white rounded-2xl lg:w-64 w-full sm:w-60 items-center justify-between lg:grid sm:grid sm:text-center flex lg:justify-center'>
            <h1 className='p-3 bg-green-400 rounded-full w-10 h-10 text-center ml-12 flex items-center justify-center'><PaintBucket/></h1>
            <h1 className='text-black text-bold text-2xl'>Design</h1>
            <p className='text-zinc-500 ml-8'>+95 findings</p>
          </div>
           <div className=' mt-3 p-3 bg-white rounded-2xl lg:w-64 w-full sm:w-60  items-center justify-between sm:grid sm:text-center lg:grid flex lg:justify-center'>
            <h1 className='p-3 bg-green-400 rounded-full w-10 h-10 text-center ml-12 flex items-center justify-center'><Camera/></h1>
            <h1 className='text-black text-bold text-2xl'>Photography</h1>
            <p className='text-zinc-500 ml-8'>+70 findings</p>
          </div>
           <div className=' mt-3 p-3 bg-white rounded-2xl lg:w-64 w-full sm:w-60  items-center justify-between sm:grid sm:text-center lg:grid flex lg:justify-center'>
            <h1 className='p-3 bg-green-400 rounded-full w-10 h-10 text-center ml-12 flex items-center justify-center'><Pen/></h1>
            <h1 className='text-black text-bold text-2xl'>Writing</h1>
            <p className='text-zinc-500 ml-8'>+50 findings</p>
          </div>
           <div className=' mt-3 p-3 bg-white rounded-2xl lg:w-64 w-full sm:w-60  items-center justify-between lg:grid flex sm:grid sm:text-center lg:justify-center'>
            <h1 className='p-3 bg-green-400 rounded-full w-10 h-10 text-center ml-12 flex items-center justify-center'><Globe/></h1>
            <h1 className='text-black text-bold text-2xl'>Language</h1>
            <p className='text-zinc-500 ml-8'>+37 findings</p>
          </div>
        </motion.div>
        <div className="trusted-by mt-25 bg-white/30 backdrop-blur-xl border border-white/60 shadow-lg text-slate-800  font-bold py-3 -z-50">
          <h1 className='text-center text-2xl text-slate-500'>.TRUSTED BY.</h1>
          <marquee behavior="" direction="left" className="text-[#2e7d6b] font-caveat tracking-wide leading-[0.95]">
            Developers. Designers. Photographers. Writers. Tutors. Freelancers. Creators
          </marquee>
        </div>

        <div className='FAQs mt-30 lg:ml-35 lg:mr-35 grid lg:grid-cols-2 sm:grid-cols-1 grid-cols-1 ml-4 mr-4'>
          <div>
            <h1 className='flex gap-2 mt-4'><img src={apple_icon} alt="" width={20} height={20}/><span className='text-green-800'>FAQ</span></h1>
            <h1 className='text-6xl font-semibold'>Questions <br /> before you start.</h1>
            <h1 className='flex text-slate-600 gap-2'>Something else? <button className='border-b border-b-green-800 text-green-800' onClick={()=>{alert("contactPhone: 0796884110 OR Email: hussein604@gmail.com")}}>Ask Us?</button></h1>
          </div>
          <div className='lg:mt-0 mt-8'>
            <hr className='text-xl text-slate-400'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>What is SkillsBridge?</summary>
            <p className='text-slate-600'>SkillBridge connects students and young professionals with real, practical skills - through courses , mentors <br />
            and hands on projects that actually prepare you for jobs.
            </p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>Who can use SkillsBridge?</summary>
            <p className='text-slate-600'>Anyone -students,fresh graduates,job seekers and even working professionals who want to upskill or switch careers</p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>Do I need skills to join?</summary>
            <p className='text-slate-600'>No.You can join start as a complete beginner.We guide you from basics to portfolio-ready projects.Pick any post you that fits the skills you need <br />
            view the details of the post you will find the contact and email of the mentor who posted the skill.</p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>How do i learn on SkillsBridge?</summary>
            <p className='text-slate-600'>Pick a track, talk to the mentor who posted the skill, get feedback from mentors reach out to them when you are stuck.</p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>Is SkillsBridge Free?</summary>
            <p className='text-slate-600'>SkillsBridge is always free for anyone who wants to join and learn new skills.</p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          <details className='mt-7'>
            <summary className='font-bold lg:text-3xl text-2xl'>How do i contact Support?</summary>
            <p className='text-slate-600'>Click the ask us link for more details and clarification.</p>
          </details>
          <hr className='text-xl text-slate-400 mt-5'/>
          </div>

          
        </div>

        <motion.div className="call-section mt-26 h-auto lg:bg-[linear-gradient(110deg,#176542_0%,#113934_45%,#0F172A_100%)] p-6  font-bold py-6 lg:ml-18 lg:mr-18 rounded-2xl  lg:px-24 lg:flex items-center justify-center text-center"
          initial={{opacity: 0, rotateY: 90}}
          whileInView={{opacity: 1, rotateY: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 2, delay: 0.2}}
        >
          <div className='lg:w-[50%] w-full flex items-center justify-center'>
            <img src={post_icon} alt=""  className='rounded-2xl lg:w-87.5 lg:h-87.5 sm:w-full w-full'/>
          </div>
          <div className='lg:grid lg:w-[50%] lg:mt-0 mt-5'>
          <h1 className='lg:text-5xl font-bold text-slate-400 sm:text-6xl text-7xl lg:text-start sm:text-center text-center'>Your skills deserve to be seen</h1>
          <p className='lg:text-3xl text-slate-600 sm:text-2xl lg:text-start sm:text-center text-center'>Dont keep your talents hidden.Join Skills bridge create a profile and let right people discover what you can do.</p>
          <Link to="/register" ><button className='bg-green-400 outline-green-400 p-3 rounded-lg lg:w-40 sm:w-full w-full text-center  sm:mt-3 mt-4  cursor-pointer text-white hover:bg-[#ffff] hover:text-slate-700 lg:mt-2 flex items-center justify-center gap-2'>Get Started<ArrowRight/></button></Link>
          </div>
        </motion.div>
        <div className="footer mt-40">
          <Footer/>
        </div>
      </section>
    </div>
  )
}

export default Home
