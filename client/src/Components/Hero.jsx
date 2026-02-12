import React from 'react'
import { useNavigate } from 'react-router-dom'
import userGroup from '../assets/user_group.png'


const Hero = () => {

const navigate = useNavigate();


  return (
    <div
  className="
    px-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full
    bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat
    min-h-screen pt-44 sm:pt-36 md:pt-44 bg-center
  ">
      <div className='text-center mb-6 '>
        <h1 className='text-2xl sm:text-4xl md:text-6xl text-fuchsia-950
        font-light mx-auto leading-[1.2]'>
          Craft professional-grade content smarter and faster with<br/>
         <span className='text-fuchsia-300'>AI tools</span>
        </h1>
        <p className='mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto
        max-sm:text-xs text-gray-600'>
          Transform your content creation with our premium AI tools.
          Write articles, remove backgrounds, and enhance your workflow in seconds.
        </p>
      </div>

      <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
        <button onClick={()=>navigate('/ai')} className='bg-fuchsia-300 text-white 
        px-10 py-3 rounded-lg hover:scale-105 active:scale-95 transition 
        cursor-pointer'>Start creating now</button>
        <button className='bg-white px-10 py-3 rounded-lg border
         border-gray-300 hover:scale-105 active:scale-95 transition
        cursor-pointer'>Watch demo</button>
      </div>
         <div className='flex items-center gap-4 mt-8 mx-auto text-gray-600'>
         <img src={userGroup} alt="users" className="h-6" />
          Trusted by over 10k+ users
          </div>


    </div>
  )
}


export default Hero
