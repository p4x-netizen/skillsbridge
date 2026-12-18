import { BrowserRouter,Routes,Route, Navigate } from "react-router-dom"
import Home from "./components/Home"
import Explore from "./components/Explore"
import Login from "./Login"
import Register from "./Register"
import Dashboard from "./components/Dashboard"
import Post from "./components/Post"
import Myskills from "./components/Myskills"
import View from "./components/View"
import EditPost from "./components/EditPost"
import DeleteSkill from "./components/DeleteSkill"
import EditProfile from "./components/EditProfile"

const App = () => {
  /*function ProtectedRoute ({children}: any){
    const isLoggedIn = localStorage.getItem('userID')
    if(!isLoggedIn){
      return <Navigate to="/login" replace/>
    }
    return children;
  }*/
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/explore" element={<Explore/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard/:id"
    element={<Dashboard/>}/>
    <Route path="/post" element={<Post/>}/>
    <Route path="/myskills" element={<Myskills/>}/>
    <Route path="/viewdetails/:id" element={<View/>}/>
    <Route path="/edit/:id" element={<EditPost/>}/>
    <Route path="/deleteskill/:id" element={<DeleteSkill/>}/>
    <Route path="/profile/:id" element={<EditProfile/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App
