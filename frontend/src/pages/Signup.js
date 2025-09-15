import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import loginIcons from '../assest/signin.gif';
import { imageConvert } from '../helpers/imageConvert';
import { signUp } from '../service/Opretions/user';
import {useDispatch} from 'react-redux'
import toast from 'react-hot-toast';

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({email:"", password:"", name:"", chafirmpassword:"", profilePic:""});
  const dispatch = useDispatch();


  const handleOnChange = (e) =>{
      const {name , value} = e.target;

      setFormData((prev)=>{
        return{
          ...prev,
          [name]:value
        }
      })
  }

  const HandleOnSubmit = async(e) => {
    e.preventDefault();

    if (formData.password !== formData.chafirmpassword) {
      console.log("Password and Confirm Password do not match");
      toast.error("Passwords do not match");
      return;
    }else{
        try{

          const result = await dispatch(signUp(formData));

          if (result?.success) {
            toast.success(result.message || "Signup successful!");
            navigate("/login");
          }
        }catch(error){
            toast.error("Signup failed");
        }
    }
  };


  const handleOpenPic = async(e) =>{
    const file = e.target.files[0];
    
    const imagePic = await imageConvert(file);
    // console.log("file", imagePic);
    setFormData((prev)=>{
       return{
          ...prev,
          profilePic : imagePic
       }
    })
  }

  return (
    <section id='login'>
         <div className='mx-auto container p-4 flex items-center justify-between'>
            
            <div className='bg-white p-5 w-full mx-auto max-w-sm '>
                 <div className='w-20 h-20 mx-auto border  rounded-full relative overflow-hidden'>
                    <div>
                       <img src={formData.profilePic || loginIcons} alt='login icons'/>
                    </div>
                    <form>
                        <label>
                          <div className='text-xs bg-opacity-95 font-medium  bg-slate-200 cursor-pointer text-center py-4 absolute bottom-0 w-full'>
                            Upload Photo
                          </div>
                          <input type='file' className='hidden' onChange={handleOpenPic}/>
                        </label>
                    </form>
                 </div>

                <h2 className="text-2xl font-semibold text-center ">Create an Account</h2>

                 <form className='pt-6 flex flex-col gap-2' onClick={HandleOnSubmit}>

                    <div className='grid '>
                      <label>Name : </label>
                      <div className='bg-slate-100'>
                        <input
                          type='name'
                          placeholder='enter name....'
                          name='name'
                          value={formData.value}
                          required
                          onChange={handleOnChange}
                          className='w-full p-2 h-full outline-none bg-transparent'
                        />  
                      </div>
                    </div>

                    <div className='grid'>
                      <label>Email : </label>
                      <div className='bg-slate-100'>
                        <input
                          type='email'
                          placeholder='enter email....'
                          name='email'
                          value={formData.value}
                          onChange={handleOnChange}
                          required
                          className='w-full p-2 h-full outline-none bg-transparent'
                        />  
                      </div>
                    </div>

                    <div className='grid mt-1'>
                      <label>Password : </label>
                      <div className='bg-slate-100 p-2 flex'>
                        <input
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          name='password'
                          required
                          onChange={handleOnChange}
                          placeholder='enter password....'
                          className='w-full h-full outline-none bg-transparent'
                        />
                        <div className='cursor-pointer text-xl' onClick={()=>setShowPassword((prev)=>!prev)}>
                          <span>
                            {
                              showPassword ? (
                                 <FaEyeSlash/>
                              ) : (
                                <FaEye/>
                              )
                            }

                          </span>
                        </div>
                      </div>
                    </div>

                    <div className='grid mt-1'>
                      <label>Confirm Password : </label>
                      <div className='bg-slate-100 p-2 flex'>
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.chafirmpassword}
                          name='chafirmpassword'
                          onChange={handleOnChange}
                          required
                          placeholder='enter confirm password....'
                          className='w-full h-full outline-none bg-transparent'
                        />
                        <div className='cursor-pointer text-xl' onClick={()=>setShowConfirmPassword((prev)=>!prev)}>
                          <span>
                            {
                              showConfirmPassword ? (
                                 <FaEyeSlash/>
                              ) : (
                                <FaEye/>
                              )
                            }

                          </span>
                        </div>
                      </div>
                    </div>

                   <button className='bg-red-600 hover:bg-red-700 text-white w-full px-6 mt-4 py-2 max-w-[150px] text-xl rounded-full hover:scale-110 transition-all mx-auto block'>Sign Up</button>
                 </form>

                 <p className='my-5 '>already  have account ? <Link to={"/login"} className='hover:text-red-600 hover:underline'>Login</Link></p>
            </div>
        </div>
    </section>
  )
}

export default Signup
