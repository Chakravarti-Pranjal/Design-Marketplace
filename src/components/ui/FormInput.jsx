'use client'
import Image from 'next/image'
import React, { useState } from 'react'

const FormInput = ({ label, name, type, placeholder, value, handleChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label htmlFor={name} className='text-[#0C1421] pl-1 '>{label}</label>
      <div className='border border-[#D4D7E3] bg-[#F7FBFF]/70 text-[#8897AD] rounded-xl w-full h-[45px] px-3 mt-0.5 flex items-center justify-between'>
        <input 
          type={name === 'password' ? (showPassword ? 'text' : 'password') : type}
          name={name}
          id={name}
          value={value}
          onChange={handleChange} 
          placeholder={placeholder} 
          className='outline-none border-none bg-transparent w-full' 
        />

        {name === 'password' && (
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
        )}
      </div>
    </div>
  )
}

export default FormInput
