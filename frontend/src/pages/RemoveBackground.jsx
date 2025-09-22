import { Eraser, Image, Sparkle, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

import { useAuth } from '@clerk/clerk-react'
import { Toaster, toast } from 'react-hot-toast'

const RemoveBackground = () => {

  const imageStyle = ['Realistic', 'Ghibli Style', 'Anime Style', 'Cartoon Style', 'Fantasy Style', 'Realistic Style', '3d Style', 'Potrait Style'
  ]


  const [selectedStyle, setSelectedStyle] = useState('General')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState("")

  const { getToken } = useAuth();


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}`

      const { data } = await axios.post('/api/ai/generate-blog-title', { prompt }, { headers: { Authorization: `Bearer ${await getToken()}` } })

      if (data.success) {
        setContent(data.content)
      }
      else {
        toast.error(error.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      {/*left col */}

      <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
        <div className='h-full overflow-y-scroll p-6 flex items-start flex-erap gap-4 text-gray-200'>
          <Sparkles className='w-6 text-[#ee800a]' />
          <h1 className='text-xl text-amber-800 font-semibold'>Background Remove</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Upload Image</p>

        <input
        onChange={(e) => setInput(e.target.files[0])}  
        type="file"
        accept="image/*" 
        className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 text-gray-600'  required />

        <p className='text-xs text-gray-500 font-light mt-1'>Supports JPG, PNG, and other image formats</p>

        
        
        <button disabled={loading} className='w-full flex rounded-lg p-5 justify-center items-center gap-2 bg-gradient-to-r from-[#e78738] to-orange-600 text-white'>
          {loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Eraser className='w-5' />}
            Remove Background
        </button>
      </form>

      {/*for right col */}

      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col vorder border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <Eraser className='w-5 h-5 text-[#e78738]' />
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>

        {!content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <Eraser className='w-9 h-9 text-[#e78738]' />
              <p>Upload an image and click "Remove Background" to get started </p>
            </div>

          </div>
        ) : (
          <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-600'>
            <div className='reset-tw'>
              <Markdown>{content}</Markdown>
            </div>
          </div>
        )}


      </div>
    </div>
  )
}

export default RemoveBackground
