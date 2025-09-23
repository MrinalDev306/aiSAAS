import { Eraser, FileText, Sparkles } from 'lucide-react';
import React, {useState} from 'react'

const ReviewResume = () => {

  const [input, setInput] = useState('');
  const [object, setObject] = useState('');
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState(null); // placeholder for processed image

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate processing delay
    setTimeout(() => {
      setContent('processed-image-placeholder'); // replace with actual image logic
      setLoading(false);
    }, 2000);
  };
  return (
 <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      {/* Left Column */}
      <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
        <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-gray-200'>
          <Sparkles className='w-6 text-[#dd7506]' />
          <h1 className='text-xl text-amber-800 font-semibold'>Review Resume</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Upload Image</p>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          type='file'
          accept='application/pdf'
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 text-gray-600'
          required
        />

        <p className='mt-6 text-sm font-medium'>Supports PDF resume only.</p>
        

        <button
          disabled={loading}
          className='w-full flex rounded-lg p-5 justify-center items-center gap-2 bg-gradient-to-r from-[#e78738] to-orange-800 text-white mt-4'
        >
          {loading ? (
            <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span>
          ) : (
            <FileText className='w-5' />
          )}
          Review Resume
        </button>
      </form>

      {/* Right Column */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <FileText className='w-5 h-5 text-[#e78738]' />
          <h1 className='text-xl font-semibold'>Analysis Results</h1>
        </div>

        {!content ? (
          <div className='flex-1 flex justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <FileText className='w-9 h-9 text-[#e78738]' />
              <p>Upload an resume and click "Review Resume" to get started</p>
            </div>
          </div>
        ) : (
          <div className='flex-1 flex justify-center items-center'>
            <img src={URL.createObjectURL(input)} alt='Processed' className='max-w-full max-h-80 rounded-md' />
          </div>
        )}
      </div>
    </div>
  )
}

export default ReviewResume
