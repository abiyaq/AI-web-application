import { useAuth } from '@clerk/clerk-react';
import { HashIcon, Sparkles } from 'lucide-react'
import  { useState } from 'react'
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import axios from 'axios';
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;


const BlogTitles = () => {

const BlogCategories = [ 'General', 'Technology', 'Business', 'Health', 
  'Lifestyle', 'Education', 'Travel', 'Food']

const [selectedCategory, setselectedCategory] = useState('General')
const [input, setInput] = useState('')

const [loading, setLoading] = useState(false)
const [content, setContent] = useState('')

const {getToken} = useAuth()

const onSubmitHandler = async(e)=>{
  e.preventDefault();
  try {
    setLoading(true)
    const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}`
    
    const {data} = await axios.post('/api/ai/generate-blog-title', {prompt},
      {headers: {Authorization: `Bearer ${await getToken()}`}})
      if (data.success) {
        setContent(data.content)
      } else {
        toast.error(data.message)
      }
  } catch (error) {
    toast.error(data.message )
  }
  setLoading(false)
}

  return (
    <div className='h-full overflow-y-scroll p-6 flex gap-6 items-start
    text-slate-700'>
      {/* left colum */}
        <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border
        border-gray-200'>
          <div className='flex items-center gap-3'>
            <Sparkles className='w-6 text-[#6819d7]'/>
            <h1 className='text-xl font-semibold'>AI Title Generator</h1>
          </div>
          <p className='mt-6 text-sm font-medium'>keyword</p>

          <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" className='w-full p-2 px-3 mt-2 outline-none
          text-sm rounded-md border border-gray-300' placeholder='The future of artificial intelligence is....'
           required/>
            
            <p className='mt-4 text-sm font-medium'>Category</p>

         <div className='mt-2 grid grid-cols-2 gap-3 max-w-sm'>
              {BlogCategories.map((item)=>(
                <span onClick={()=> setselectedCategory(item)} 
                className={`text-xs px-4 py-1 border rounded-full cursor-pointer
                   ${selectedCategory === item ? 'bg-indigo-50 text-indigo-700' : 
                   'text-gray-500 border-gray-300'} `} key={item}>{item}</span>

              ))}
            </div>
              <br />
              <button disabled ={loading}  className='w-full flex justify-center items-center gap-2
              bg-linear-to-r from-indigo-700 to-indigo-400 text-white px-4 py-2 mt-6
              text-sm rounded-lg cursor-pointer'>
                {loading ? <span className='w-4 h-4 my-1 rounded-full border-2
                  border-t-transparent animate-spin'></span> : <HashIcon className='w-5' />}
                Generate title
              </button>
        </form>
{/*right colum */}
<div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border
border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <HashIcon className='w-5 text-indigo-700'/>
          <h1 className='text-xl font-semibold'>Generated titles</h1>
          </div>   
          {
            !content ? (
              <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5
            text-gray-400'>
         <HashIcon className='w-9 h-9'/>
         <p>Enter a topic and click "Generate title" to get started</p>
            </div>
            </div>  

            ) : (
              <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-600'>
              <div className='reset-tw'>
                <Markdown>{content}</Markdown> 
                 </div>

            </div>
            )
          }
          
</div>

    </div>
  )
}

export default BlogTitles
