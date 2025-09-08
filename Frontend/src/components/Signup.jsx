import React from 'react'
import { Link,  useLocation, useNavigate } from 'react-router-dom' 
import Login from './Login'
import { useForm } from "react-hook-form"
import axios from 'axios' 
import toast from 'react-hot-toast';
import { use } from 'react'

function Signup() {
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const navigate = useNavigate();


   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
  
    const onSubmit = async(data) => {
      const userInfo ={
         fullname:data.fullname,
         email:data.email,
         password:data.password
      }
    await  axios.post("http://localhost:4001/user/signup", userInfo)
      .then((res)=>{
         console.log(res.data)
         if(res.data){
            toast.success('Signup successfully!');
            navigate(from, { replace: true });
          
         }
         localStorage.setItem("user", JSON.stringify(res.data.user))
    }).catch((err)=>{
         console.error("Error during signup:", err);
         toast.error(err.response?.data?.message || 'Signup failed. Please try again.!' );
    })
   }
  
    return (
     <>
      <div className='flex h-screen items-center justify-center '>
          <div  className="p-5 rounded-xl relative shadow-[0_8px_30px_rgba(0,0,0,0.7)] w-80 sm:w-96 md:w-[420px] lg:w-[500px]">
            <form className="" onSubmit={handleSubmit(onSubmit)} >
 
               <div className='flex justify-between'>
                  <h3 className="font-bold text-lg">Signup</h3>

                  <Link 
                    to="/" 
                    className=" right-3 top-3 bg-gray-400 text-white px-2 py-0.5 text-lg rounded-2xl hover:bg-gray-600 duration-200"
                  >
                    ✕
                  </Link>
               </div>

               {/* Name */}
               <div className='mt-4 space-y-3'>
                  <span>Name</span> <br />
                  <input type="text" placeholder='Enter your fullname'
                     className='w-72 sm:w-80 md:w-96 lg:w-[420px] px-3 py-1 border rounded-md outline-none' 
                     {...register("fullname", { required: true })} /> <br />
                  {errors.fullname && <span className='text-sm text-red-500'>This field is required</span>}
               </div>
  
               {/* email */}
               <div className='mt-4 space-y-2'>
                  <span>Email</span> <br />
                  <input type="email" placeholder='Enter your email'
                     className='w-72 sm:w-80 md:w-96 lg:w-[420px] px-3 py-1 border rounded-md outline-none'
                     {...register("email", { required: true })} /> <br />
                  {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
               </div>

               {/* password */}
               <div className='mt-4 space-y-2'>
                  <span>Password</span> <br />
                  <input type="text" placeholder='Enter password'
                     className='w-72 sm:w-80 md:w-96 lg:w-[420px] px-3 py-1 border rounded-md outline-none'
                     {...register("password", { required: true })}  /> <br />
                  {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
               </div>
        
               {/* button */}
               <div className='flex justify-around mt-4 '>
                  <button className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-150'>Signup</button>
                  <p>Have account? 
                     <button
                        type="button"
                        onClick={() => document.getElementById("my_modal_2").showModal()}
                        className='underline text-blue-700 text-lg cursor-pointer'>Login</button>
                  </p>
               </div>

            </form>
          </div>
      </div>

      {/* Login modal ko Signup form ke bahar render karenge */}
      <Login/>
     </>
  )
}

export default Signup
