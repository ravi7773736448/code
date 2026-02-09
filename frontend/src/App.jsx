
import { useState } from 'react';
import axios from 'axios'

const App = () => {
 
   const [name,setName] = useState("");
   const [email,setEmail] = useState("");
   const [password,setPassword] = useState("");
   const [showPassword,setShowPassword] = useState(false);


   const handleSubmit = (e) =>{
     e.preventDefault();
     console.log("form submitted");
      const data =  {
             name,email,password
      }
      axios.post("http://localhost:3000/api/auth/register",data,{
        withCredentials: true
      }).then(()=>{
        console.log("data send to backend successfully");
        setName("");
        setEmail("");
        setPassword("")
      })

     
     

   }
  return (
    <div className='flex justify-center items-center pt-60'>
      
    <form className='flex gap-5 flex-col justify-center items-center border-2 h-[280px] w-[250px] rounded-2xl' onSubmit={handleSubmit}>

     <input className='border-2 text-center p-3 rounded-2xl' value={name} type="text" placeholder='enter your name' onChange={(e)=>{
      setName(e.target.value)
     }} />
     <input className='border-2 text-center p-3 rounded-2xl' type="email" value={email} placeholder='enter your email' onChange={(e)=>{
      setEmail(e.target.value)
     }} />
     <div className='relative'>
      <input className='border-2 text-center p-3 rounded-2xl' type={showPassword ? "text" : "password"} value={password} placeholder='enter your password ' onChange={(e)=>{
      setPassword(e.target.value)
       }} />
     
     <i onClick={()=> setShowPassword(!showPassword)}
     className={`absolute right-4 top-1/2 -translate-y-1/2  cursor-pointer
                    ${showPassword ? "ri-eye-line": "ri-eye-off-line"}
      `}></i>
     
     
     </div>
     <button className='p-3 border-2 rounded-2xl bg-black text-white'>Click here!</button>
    </form>




     
    </div>
  )
}

export default App
