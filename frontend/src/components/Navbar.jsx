import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from "@clerk/clerk-react"


const Navbar = () => {

  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();


  return (
    
    <div
      className='z-5 fixed  w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32 cursor-pointer'>

      <img
        src={assets.logo}
        alt="logo"
        className='w-32 sm:w-44 cursor-pointer'
        onClick={() => navigate('/')}
      />

      {
        user ? <UserButton /> : (
          <button
            onClick={openSignIn}
<<<<<<< HEAD
            className='flex items-center gapt-2 rounded-full text-sm cursor-pointer bg-orange-500 hover:bg-orange-400 duration-200 text-white px-10 py-2.5'>
=======
            className='flex items-center gapt-2 rounded-full text-sm cursor-pointer bg-purple-600 hover:bg-purple-800 duration-150 text-white px-10 py-2.5'>
>>>>>>> 9110a2a627674ccf441b17afcfadc5973a899337
            Get Started
            <ArrowRight className='w-4 h-4' />
          </button>
        )
      }

    </div>
  )
}

export default Navbar
