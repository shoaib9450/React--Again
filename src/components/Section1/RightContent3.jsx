import React from 'react'
import { FaArrowRight } from "react-icons/fa";
const RightContent3 = () => {
  return (
     <div className='h-full w-80 relative rounded-4xl py-3 px-4 text-wrap'>
            <img className='h-full object-cover overflow-hidden rounded-4xl' src="https://images.unsplash.com/photo-1583694234430-a276ac62344d?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                    <div className='absolute top-0 left-0 h-full p-10 flex flex-col justify-between '>
                        <h2 className='bg-white rounded-full h-5 w-5 flex justify-center items-center font-bold'>3</h2>
                         <div className='mt-45'>
                            <p className='text-lg text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, distinctio eius. Ut dolore reprehenderit at my home .</p>
                         </div>
                        <div className=''>
                            <button className='bg-blue-500 font-medium px-8 py-2 rounded-full text-lg'>Satisfied</button>
                             <button className='bg-blue-600 font-medium px-4 py-2 rounded-full text-lg ml-10' ><FaArrowRight /></button>
                        </div>
                         </div>
        </div>
  )
}

export default RightContent3