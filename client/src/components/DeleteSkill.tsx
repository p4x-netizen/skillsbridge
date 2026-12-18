import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
//import { toast,Toaster } from 'react-hot-toast';

const DeleteSkill = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    axios.delete(`https://skillsbridge-backend-pysy.onrender.com/deleteskill/${id}`)
    .then((res: any)=>{
        navigate('/explore')
    })
    .catch((err: any)=>console.log(err))
  return (
    <div>
        <h1>Deleting</h1>
      
    </div>
  )
}

export default DeleteSkill
