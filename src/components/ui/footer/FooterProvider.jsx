'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import Footer from './Footer';

const FooterProvider = ({children}) => {
    const pathName = usePathname();

    const hideFooterPaths = [
        '/auth'
    ]
  return (
    <div>
        {children}

      {!hideFooterPaths.includes(pathName) && <Footer />}
    </div>
  )
}

export default FooterProvider
