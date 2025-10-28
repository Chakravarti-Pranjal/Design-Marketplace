'use client'
import React, { useState } from 'react'
import SignIn from './SignIn';
import SignUp from './SignUp';

const Auth = () => {
const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className='w-full'>
      {isSignIn ? <SignIn isChanged={()=>setIsSignIn(false)} /> : <SignUp isChanged={()=>setIsSignIn(true)} />}
    </div>
  )
}

export default Auth
