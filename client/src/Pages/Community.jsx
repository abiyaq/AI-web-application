import {useAuth, useUser} from '@clerk/clerk-react'
import React, { useState } from 'react'
import {dummyPublishedCreationData} from '../assets/assets'
import { useEffect } from 'react'
import { Heart } from 'lucide-react'
import axios from 'axios'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;


const Community = () => {

const [creations, setCreations] = useState([])
const {user} = useUser()
const [loading, setLoading] = useState(true)
const {getToken} = useAuth()    


const fetchCreations = async ()=>{
  // setCreations(dummyPublishedCreationData)
  try {
    const {data} = await axios.get('/api/user/get-published-creations', {
      headers:{Authorization: `Bearer ${await getToken()}`}
    })
    if (data.success) {
      setCreations(data.creations)
    } else {
      toast.error(data.message)
    }
  } catch (error) {
          toast.error(data.message)
  }
  setLoading(false)
}

const imageikeToggle = async (id)=>{
  try {
    const {data} = await axios.post('/api/user/toggle-like-creation', {
      headers:{Authorization: `Bearer ${await getToken()}`}
    })

    if (data.success) {
      toast.success(data.message)
      await fetchCreations()
    } else {
      toast.error(data.message)
    }
  } catch (error) {
  toast.error(error.message)

    
  }
}

useEffect(()=>{
  if (user) {
    fetchCreations()  
  }
},[user])

  return !loading ? (
    <div className='flex-1 h-full flex-col gap-4 p-6'>
      creations
      <div className='bg-white h-full w-full rounded-xl overflow-y-scroll'>
         {creations.map((creation, index)=>(
            <div key={index} className='relative group inline-block pl-3 pt-3 w-full
            sm:max-w-1/2 lg:max-w-1/3'>
              <img src={creation.content} alt="" className='w-full h-full
              object-cover rounded-lg' />
              
              <div className='absolute bottom-0 top-0 right-0 left-3 flex gap-2
              items-end justify-end group-hover:justify-between p-3
              group-hover:bg-linear-to-b from-transparent to-black/80 text-white
              rounded-lg'>
                <p className='text-sm hidden group-hover:block'>{creation.prompt}</p>
                <div>
                  <p>{creation.likes.length}</p>
                  <Heart onClick={()=> imageikeToggle(creation.id)} className={`min-w-5 hover:scale-110 cursor-pointer $
                    {creation.likes.includes(user.id) ? 'fill-red-500 text-red-600' :
                    'text-white'}`}/>
                </div>
              </div>
        
            </div>
      
         ))}
      </div>
    </div>
  ) : (
    <div className='flex justify-center items-center  h-full'>
      <span className='w-10 h-10 rounded-full border-3 border-t-transparent
      border-gray-600 animate-spin'></span>
    </div>
  )
}

export default Community
