import logo_icon from '../assets/skills.png'
import { FaFacebook,FaTwitter,FaTiktok,FaLinkedin } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import {
  FileText,
  ShieldCheck,
  LifeBuoy
} from 'lucide-react'
import {toast,Toaster} from 'react-hot-toast'


const Footer = () => {
  const useToast = () =>{
    toast.success("Your subscription is successfull!!")
  }
  return (
    <div className="bg-[linear-gradient(110deg,#176542_0%,#113934_45%,#0F172A_100%)] p-6">
      <div className='lg:grid-cols-4 grid sm:grid-cols-2 grid-cols-1 lg:text-start sm:text-center text-start mt-5 text-light'>
        <div className="logo">
            <img src={logo_icon} alt="" className='w-50'/>
            <h1 className='text-2xl font-bold'>Find People <span className='text-green-400'>Discover Skills</span></h1>
            <p className='text-2xl text-bold text-white'>A simple platform to share your skills <br />
            and connect with others.</p>
        <div className='text-green-400 text-2xl mt-4 flex gap-4 items-center justify-start'>
            <FaFacebook/>
            <FaTwitter/>
            <FaTiktok/>
            <FaLinkedin/>
        </div>
        </div>
        <div className="links flex flex-col">
            <h1 className='text-black text-2xl'>Quick Links</h1>
            <Link to="/" className='text-xl text-white hover:text-green-400'>Home</Link>
            <Link to="/explore" className='text-xl text-white hover:text-green-400'>Explore</Link>
            <Link to="/explore" className='text-xl text-white hover:text-green-400'>Categories</Link>
            <Link to="/" className='text-xl text-white hover:text-green-400'>About</Link>
        </div>
        <div className="support">
            <h1 className='text-black text-2xl'>Support</h1>
           <Link to="/"><h1 className='text-xl text-green-400 flex gap-3 hover:text-white'><LifeBuoy/>Help Center</h1></Link>
           <Link to="/"><h1 className='text-xl text-green-400 flex gap-3 hover:text-white'><ShieldCheck/>Privacy Policy</h1></Link>
            <Link to="/"><h1 className='text-xl text-green-400 flex gap-3 hover:text-white'><FileText/>Terms of service</h1></Link>
        </div>
        <div>
            <h1 className='text-black text-2xl'>News Letter</h1>
            <p className='text-xl text-white'>Get Updates</p>
            <div className='flex flex-col'>
            <form action="">
             <div>
            <input type="email"  placeholder="sarahjenkins@gmail.com" name="email"   className="lg:w-96 sm:w-96 w-full p-2 border-b border-b-gray-400 outline-0 text-white" required/>
            </div>
            <div className="mt-3">
            <button type="button" onClick={useToast} className="lg:w-96 sm:w-96 w-full p-2 rounded-lg bg-green-400 text-white font-bold">Subscribe</button> 
            </div>  
            <Toaster/> 
            </form>
            </div>
        </div>
      </div>
      <div className="mt-5">
        <hr className='text-slate-700'/>
        <h1 className='text-slate-800 font-bold'>&copy; 2026 CLAY TECHNOLOGIES.All rights reserved.</h1>
      </div>
    </div>
  )
}

export default Footer
