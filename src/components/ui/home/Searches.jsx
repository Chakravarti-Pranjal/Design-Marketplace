import React from 'react'

const searchData = ['Logo', 'Flyer', 'Icon', 'Boucher', 'Poster', 'T-shirt', 'After Effect', 'Photoshop', 'Book', 'Background Mockup', 'Business Card', 'Boucher', 'Poster']

const PopularSearches = () => {
  return (
    <div className='w-full py-5 pb-12'>
      <div className="w-11/12 mx-auto">
        <h2 className="text-3xl font-bold mb-8">Popular Searches</h2>
        <div className='flex flex-wrap gap-5'>
        {searchData.map((item, index) => (
            <p key={index} className='border border-[#00000033] rounded-full px-8 py-2 text-[#0E0E0E]/50'>{item}</p>
        ))}
            
        </div>
      </div>
    </div>
  )
}

export default PopularSearches
