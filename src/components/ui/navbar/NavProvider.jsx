'use client'
import React from 'react'
import Navbar from './Navbar'
import { usePathname } from 'next/navigation'

const NavProvider = ({children}) => {
    const pathName = usePathname();

    const hideNavbarPaths = [
        '/auth'
    ]
  return (
    <div>
      {!hideNavbarPaths.includes(pathName) && <Navbar />}

      {children}
    </div>
  )
}

export default NavProvider
