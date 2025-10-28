import React, { useState } from 'react'
import FormInput from '../ui/FormInput';
import Image from 'next/image';

const SignIn = ({isChanged}) => {
  window.scrollTo(0, 0); 
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const onHandleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData({ ...formData, [name]: value }); 
  };

  return (
    <div className='w-full'>
    {/* Sign in section */}
          <div className="w-11/12 mx-auto py-10 flex justify-between items-center ">
        {/*right form div */}
        <div className='w-1/2 px-16'>
          <h1 className='text-4xl font-bold text-[#0C1421]'>Welcome Back 👋</h1>
          <p className='text-[#313957] mt-4 mb-6 '>Today is a new day. It's your day. You shape it. 
          <br /> Sign in to start managing your projects.</p>
    
          <div className="space-y-4 w-full flex flex-col">
            <FormInput label="Email" name='email' type='email' placeholder="Example@email.com" value={formData.email} handleChange={onHandleChange}  />
            <FormInput label="Password" name='password' type='password' placeholder="At least 8 characters" value={formData.password} handleChange={onHandleChange}  />
    
            <button className='cursor-pointer text-[#1E4AE9] border-none flex justify-end items-end'>Forgot Password?</button>
    
            <button className='bg-[#0FDA48] text-white rounded-lg w-full py-2 text-lg '>Sign in</button>
          </div>
    
          <div className="flex items-center mt-12 mb-8">
            <div className='bg-[#CFDFE2]/40 h-[1px] px-10 w-full' />
            <p className='text-[#294957] text-sm font-semibold px-4'>Or</p>
            <div className='bg-[#CFDFE2]/40 h-[1px] px-10 w-full' />
          </div>
    
          <button className='bg-[#F3F9FA] text-[#313957] rounded-lg w-full h-[45px]  mb-4 cursor-pointer'>
          <Image src='/icons/Google.png' alt='google' width={25} height={20} className='inline-block mr-2' />
          Sign in with Google
          </button>
          <button className='bg-[#F3F9FA] text-[#313957] rounded-lg w-full h-[45px] cursor-pointer'>
          <Image src='/icons/Vector.png' alt='google' width={25} height={20} className='inline-block mr-2' />
          Sign in with Facebook
          </button>
    
          <p className='text-[#313957] text-center mt-8'>Don't have an account?
          <span onClick={isChanged} className='text-[#1E4AE9] cursor-pointer'> Sign up</span></p>
        </div>
    
       <div className="w-1/2">
          <Image src='/assets/Login.svg' alt='login' width={400} height={400} className='w-full ' />
       </div>
          </div>
    </div>
  )
}

export default SignIn
