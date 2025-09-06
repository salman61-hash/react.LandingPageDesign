import React from 'react'
import { GoHeartFill } from "react-icons/go";
import { IoBagHandleSharp } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";

const Navbar = () => {
  return (
   <header className='bg-white fixed top-0 left-0 right-0'>
    <nav className='max-w-[1400px] mx-auto px-10 h-[14vh] flex items-center justify-between'>
        {/* Logo */}
        <a href="/" className='text-3xl font-bold'>
          Gr<span className='text-orange-500 uppercase'>O</span>cify
        </a>

        {/* Menu */}
        <ul className='flex items-center gap-x-15 sm:gap-x-10'>
            <li>
                <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 active:text-orange-500' >Home</a>
            </li>
            <li>
                <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500' >About</a>
            </li>
            <li>
                <a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-500'>Contact</a>
            </li>
        </ul>

        {/* search & icons */}
        <div className='flex items-center gap-x-5 '>
            <div className='flex items-center  border-2 p-1 border-orange-500 rounded-full'>
                <input type="text" name="text" id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] focus:outline-none px-3'/>
                <button className='flex w-10 h-10 bg-gradient-to-b from-orange-500 to-red-500 pl-3 justify-between items-center rounded-full text-white'><IoIosSearch /></button>
            </div>
            <a href="#" className='text-zinc-800 text-2xl'><GoHeartFill /></a>
            <a href="#" className='text-zinc-800 text-2xl'><IoBagHandleSharp /></a>
        </div>
    </nav>
   </header>
  )
}

export default Navbar
