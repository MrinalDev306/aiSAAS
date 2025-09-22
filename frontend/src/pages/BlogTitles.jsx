import { Hash, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const BlogTitles = () => {

  const BlogCategories=[ 'General','Technology','Business','Health','Lifestyle','Education','Travel','Fodd'
  ]
  
  
  const [selectedCategories,setSelectedCategory]=useState('General')
  const [input,setInput]= useState('')
  
  const onSubmitHandler =async (e)=>{
    e.preventDefault();
  }
  return (
   <div className='h-full overflow-y-scroll p-6 flex items flex items-start flex-wrap gap-4 text-slate-700'>
      {/*left col */}

      <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
        <div className='h-full overflow-y-scroll p-6 flex items-start flex-erap gap-4 text-gray-200'>
          <Sparkles className='w-6 text-[#ee800a]' />
          <h1 className='text-xl font-semibold'>AI Title Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Keyword</p>
        <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300'placeholder='The future of artificial intelligence is...' required />
        <p className=' mt-4 text-sm font-medium'>Category</p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {blogCategories.map((item)=>(
            <span onClick={()=>setSelectedCategory(item)}className={`text-xs px-4 py-1 border border rounded-full cursor-ponter${selectedcategory.text===item?'bg-orange-50 text-orange-700':'text-gray-500 border-gray-300'}`} key={item}>{item}</span>
          ))}
        </div>
        <br/>
        <button className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#e78738]'>
          <Hash className='w-5' />
          Generate title
        </button>
      </form>

      {/*for right col */}

      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col vorder border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <Hash className='w-5 h-5 text-[#e78738]'/>
          <h1 className='text-xl font-semibold'>Generated titles</h1>
           <Hash className='w-9 h-9 text-[#e78738]'/>
           <p>Enter a topic and click "Generated title" to get started</p>

        </div>
        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>

          </div>

        </div>

      </div>
    </div>
  )
}

export default BlogTitles
