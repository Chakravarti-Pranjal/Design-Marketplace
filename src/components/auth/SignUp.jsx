import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

const SignUp = ({isChanged}) => {
    window.scrollTo(0, 0); 
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPass, setShowConfirmPass] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        country: '',
        state: '',
        city: '',
        pinCode: '',
        phoneNo: ''
      })
    
      const onHandleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        setFormData({ ...formData, [name]: value }); 
      };

  return (
   <div className="flex justify-between items-center relative  bg-black">
   {/* Left section with hacker image */}
   <div className="w-6/12">
     <Image src="/assets/signUp.svg" alt="login" width={400} height={400} className="w-full h-[800px]  object-cover" />
   </div>

   {/* Right form section */}
   <div className="w-[60%] px-16 bg-white rounded-tl-[4rem] rounded-bl-[4rem] py-20 absolute top-0 right-0 ">
     <h1 className="text-4xl font-bold text-[#0C1421]">Create Account</h1>

     {/* Social Buttons */}
     <div className="flex gap-2 mt-8">
       <button className="bg-[#F3F9FA] text-[#313957] rounded-lg w-full h-[45px] mb-4 cursor-pointer flex items-center justify-center">
         <Image src="/icons/Google.png" alt="google" width={25} height={20} className="inline-block mr-2" />
         Sign in with Google
       </button>
       <button className="bg-[#F3F9FA] text-[#313957] rounded-lg w-full h-[45px] cursor-pointer flex items-center justify-center">
         <Image src="/icons/Vector.png" alt="facebook" width={25} height={20} className="inline-block mr-2" />
         Sign in with Facebook
       </button>
     </div>

     {/* OR divider */}
     <div className="flex items-center mb-6 justify-center">
       <div className="bg-[#CFDFE2]/40 h-[1px] px-16" />
       <p className="text-[#294957] text-sm font-semibold px-4">Or</p>
       <div className="bg-[#CFDFE2]/40 h-[1px] px-16" />
     </div>

     {/* Form */}
     <form className="space-y-5">
       {/* Name and Email */}
       <div className="flex gap-4">
         <input
           type="text"
           placeholder="First Name"
           className="text-[#A1A1A1] border-b border-[#CFDFE2] p-1 w-full outline-none"
         />
         <input
           type="text"
           placeholder="Last Name"
           className="text-[#A1A1A1] border-b border-[#CFDFE2] p-1 w-full outline-none"
         />
       </div>

       <div>
            <label htmlFor="email" className='text-[#A1A1A1]'>Email Address</label>
            <input
            type="email"
            placeholder="Email Address"
            className="text-[#A1A1A1] border border-[#CFDFE2] p-2 w-full outline-none"
            />
       </div>

       {/* Password */}
       <div className="flex gap-4">
         <div className='flex border-b border-[#CFDFE2] w-full'>
            <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                className="text-[#A1A1A1]  p-1 w-full outline-none"
            />
            <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)} 
                        className='h-full flex items-center border-none bg-transparent cursor-pointer'
                      >
                        <Image 
                          src={!showPassword ? '/icons/eye-hide.png' : '/icons/eye.png'} 
                          alt='eye toggle' 
                          width={30} 
                          height={30} 
                        />
             </button>
         </div>
         <div className='flex border-b border-[#CFDFE2] w-full justify-between'>
            <input
                type={showConfirmPass ? 'text' : 'password'}
                placeholder="Confirm Password"
                className="text-[#A1A1A1] p-1  outline-none"
            />
            <button 
               type="button"
               onClick={() => setShowConfirmPass(!showConfirmPass)} 
                className='h-full flex items-center border-none bg-transparent cursor-pointer'
                      >
                        <Image 
                          src={!showPassword ? '/icons/eye-hide.png' : '/icons/eye.png'} 
                          alt='eye toggle' 
                          width={30} 
                          height={30} 
                        />
                      </button>
         </div>
       </div>

       {/* Location Dropdowns */}
       <div className="flex gap-4">
         <div className='w-full'>
            <label htmlFor="country" className='text-[#A1A1A1]'>Country</label>
            <select className="text-[#A1A1A1] border border-[#CFDFE2] p-2 w-full outline-none">
                <option>India</option>
                <option>Pakistan</option>
            </select>
         </div>
         <div className='w-full'>
         <label htmlFor="state" className='text-[#A1A1A1]'>State</label>
         <select className="text-[#A1A1A1] border border-[#CFDFE2] p-2 w-full outline-none">
         <option>Punjab</option>
         <option>Sindh</option>
       </select>
         </div>
         <div className='w-full'>
         <label htmlFor="city" className='text-[#A1A1A1]'>City</label>
         <select className="text-[#A1A1A1] border border-[#CFDFE2] p-2 w-full outline-none">
         <option>Lahore</option>
         <option>Karachi</option>
       </select>
         </div>
       </div>

       {/* Pin Code and Phone Number */}
       <div className="flex gap-4">
         <input
           type="number"
           placeholder="Pin Code"
           className="text-[#A1A1A1] border-b border-[#CFDFE2] p-1 w-full outline-none"
         />
         <input
           type="number"
           placeholder="Phone Number"
           className="text-[#A1A1A1] border-b border-[#CFDFE2] p-1 w-full outline-none"
         />
       </div>

       {/* Checkbox */}
       <div>
         <input type="checkbox" id="terms" />
         <label htmlFor="terms" className="pl-2">
           I agree to all the{' '}
           <Link href="/" className="text-[#4285F4]">Terms</Link> and{' '}
           <Link href="/" className="text-[#4285F4]">Privacy Policy</Link>
         </label>
       </div>

       {/* Register Button */}
       <button className="bg-[#0FDA48] text-white text-center w-full py-2 cursor-pointer rounded-md">
         Register
       </button>

       {/* Login Link */}
       <p className="text-[#313957] mt-2">
         Already have an account?
         <span onClick={isChanged} className="text-[#1E4AE9] cursor-pointer"> Login</span>
       </p>
     </form>
   </div>
 </div>
  )
}

export default SignUp
