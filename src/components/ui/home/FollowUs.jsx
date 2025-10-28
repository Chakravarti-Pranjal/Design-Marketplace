import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa6";

const FollowOn = [
    {
        icon :<FaFacebookF />,
        link : "https://www.facebook.com/",
        bgColor : "bg-[#A6BDDC]",
        color: "text-[#91B3E1]",
        followers: "753k"
    },
    {
        icon :<FaTwitter />,
        link : "https://www.facebook.com/",
        bgColor : "bg-[#82C5F5]",
        color: "text-[#82C5F5]",
        followers: "753k"
    },
    {
        icon :<FaLinkedinIn />,
        link : "https://www.facebook.com/",
        bgColor : "bg-[#87c2dc]",
        color: "text-[#71B8D8]",
        followers: "753k"
    },
    {
        icon :<FaYoutube />,
        link : "https://www.facebook.com/",
        bgColor : "bg-[#f77171]",
        color: "text-[#F77171]",
        followers: "753k"
    },
    {
        icon :<FaInstagram />,
        link : "https://www.facebook.com/",
        bgColor : "bg-[#8f40c2]",
        color: "text-[#9140C1]",
        followers: "753k"
    },
]

const FollowUs = () => {
  return (
    <div className='w-full py-5 pb-10'>
      <div className="w-11/12 mx-auto bg-[#EDFAF9] rounded-md p-10 flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-semibold text-[#303030]">
            Follow us on our social media platforms
            </h2>
            <p className='text-[#303030]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, voluptatum?</p>
        </div>
        <div className='flex gap-5'>
        {FollowOn.map((item, index) => (
            <div key={index} className='relative '>
                <div className={`${item.bgColor} rounded-full w-18 h-18 flex items-center justify-center text-white cursor-pointer hover:${item.bgColor}/80 transition-all duration-300`}>
                    <div className="text-3xl">
                        {item.icon}
                    </div>
                </div>
                <div className={`rounded-full py-1 px-2 right-[-25px] shadow-md shadow-[#00000033] bottom-[-10px] ${item.color} bg-white text-sm absolute`}>{item.followers}</div>
            </div>
        ))}
            
        </div>
      </div>
    </div>
  )
}

export default FollowUs
