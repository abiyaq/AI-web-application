import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets'
import { Gem, Sparkle } from 'lucide-react'
import { Protect, useAuth } from '@clerk/clerk-react'
import CreationItem from '../Components/CreationItem';
import axios from 'axios';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;


const Dashboard = () => {

const [creations, setCreations] = useState([])
const [loading, setLoading] = useState(true)
const {getToken} = useAuth()  

const getDashboardData = async ()=>{
  // setCreations(dummyCreationData)
  try {
    const {data} = await axios.get('/api/user/get-user-creations', {
      headers:{Authorization: `Bearer ${await getToken()}`}
    })
    if (data.success) {
      setCreations(data.creations)
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  } finally {
    setLoading(false)
  }
}

useEffect(()=>{
  getDashboardData()
},[])

  return (
    <div className="p-6 w-full">

      <div className="flex gap-4 flex-wrap">

        {/* Total Creations */}
        <div className="flex justify-between items-center w-72 p-4 px-6
          bg-white rounded-xl border border-gray-200">
          <div>
            <p className="text-sm text-gray-500">Total Creations</p>
            <h2 className="text-xl font-semibold">3</h2>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[linear-gradient(to_right,#EC4899,#A855F7)]

            flex items-center justify-center text-white">
            <Sparkle size={18} />
          </div>
        </div>

        {/* Pricing Plans */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

  {/* Basic Plan */}
  <div className="flex flex-col justify-between w-72 p-6 bg-white 
    rounded-xl border border-gray-200 shadow-sm">
    <div>
      <p className="text-sm text-gray-500">Plan</p>
      <h2 className="text-2xl font-semibold text-slate-700">Basic</h2>
      <p className="text-gray-500 text-sm mt-2">Good for beginners</p>
    </div>
    <div className="w-12 h-12 rounded-lg 
      bg-[linear-gradient(to_right,#6EE7B7,#3B82F6)]
      flex items-center justify-center text-white mt-6">
      <Gem size={20} />
    </div>
  </div>

  {/* Advanced Plan */}
  <div className="flex flex-col justify-between w-72 p-6 bg-white 
    rounded-xl border border-gray-200 shadow-sm">
    <div>
      <p className="text-sm text-gray-500">Plan</p>
      <h2 className="text-2xl font-semibold text-slate-700">Advanced</h2>
      <p className="text-gray-500 text-sm mt-2">Best for regular creators</p>
    </div>
    <div className="w-12 h-12 rounded-lg 
      bg-[linear-gradient(to_right,#FDBA74,#A855F7)]
      flex items-center justify-center text-white mt-6">
      <Gem size={20} />
    </div>
  </div>

  {/* Business Plan */}
  <div className="flex flex-col justify-between w-72 p-6 bg-white 
    rounded-xl border border-gray-200 shadow-sm">
    <div>
      <p className="text-sm text-gray-500">Plan</p>
      <h2 className="text-2xl font-semibold text-slate-700">Business</h2>
      <p className="text-gray-500 text-sm mt-2">For teams & professionals</p>
    </div>
    <div className="w-12 h-12 rounded-lg 
      bg-[linear-gradient(to_right,#F43F5E,#D946EF)]
      flex items-center justify-center text-white mt-6">
      <Gem size={20} />
    </div>
  </div>

</div>


      </div>

      {
        loading ? 
        (
              <div className='flex justify-center items-center  h-3/4'>
                <span className='w-11 h-11 rounded-full border-3 border-fuchsia-500 border-t-transparent animate-spin'></span>
              </div>
        )
        :
        (
             <div className='space-y-3'>
        <p className='mt-6 mb-4 '>Recent Creations</p>
        {
          creations.map((item)=> <CreationItem key={item.id} item={item}/>)
        }
      </div>

        )
      }

     


    </div>
  );
};
export default Dashboard
