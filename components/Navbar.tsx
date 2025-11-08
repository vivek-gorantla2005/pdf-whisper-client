"use client"
import React from 'react'
import { UserButton } from '@clerk/nextjs'
const Navbar = () => {
  return (
    <div className='flex justify-between m-5'>
      <p className='font-extrabold text-3xl'>Pdf Whisper</p>
    <div>
       <input 
         type="text" 
         className='w-96 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-grgray00 focus:border-transparent' 
         placeholder="Search your documents..."
       />
    </div>
    <ul className='flex items-center gap-10 font-semibold '>
      <li className='hover:text-gray-500 text-[#a6301b] font-extrabold transition-colors cursor-pointer'>Home</li>
      <li className='hover:text-gray-500 text-[#a6301b] font-extrabold transition-colors cursor-pointer'>Chats</li>
      <li className='hover:text-gray-500 text-[#a6301b] font-extrabold transition-colors cursor-pointer'>Uploads</li>
      <li><UserButton/></li>
    </ul>
    </div>
  )
}

export default Navbar
