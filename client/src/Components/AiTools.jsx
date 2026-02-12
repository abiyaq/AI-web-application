import React from 'react'
import { AiToolsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'

const AiTools = () => {

const navigate = useNavigate()
const {user}  = useUser()

const handleCardClick = (path) => {
    if (user) {
      navigate(path)
    } else {
      alert('Please log in to access this tool!')
    }
  }

  return (
    <div className='px-4 sm:px-20 xl:px-32 my-24'>
      <div className='text-center'>
        <h2 className='text-slate-700 text-5xl font-semibold'>Powerful AI Tools     
        </h2>
        <p className='text-gray-500 max-w-lg mx-auto'>Everything you need to create, edit, and enhance your content
           with cutting-edge AI technology.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 
gap-8 mt-10 justify-items-center">
  {AiToolsData.map((tool, index) => (
    <div
      key={index}
      className="p-8 w-full max-w-sm rounded-lg bg-fuchsia-50
      shadow-lg border border-gray-100 hover:-translate-y-1 transition-all
      duration-300 cursor-pointer"
onClick={() => handleCardClick(tool.path)}
    >
      <tool.Icon
        className="w-12 h-12 p-3 text-white rounded-xl"
        style={{
          background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
        }}
      />
      <h3 className="mt-6 mb-3 text-lg font-semibold">{tool.title}</h3>
      <p className="text-gray-400 text-sm">{tool.description}</p>
    </div>
  ))}
</div>

    </div>
  )
}

export default AiTools
