import React from 'react'
import { MdArrowOutward } from "react-icons/md";
const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3  '>
    <div className='p'>
      <h3 className='mb-7 text-6xl font-bold '>Prospective <br /> <span className= ' text-gray-600 rounded-full px-3' >Customer</span> Segmentation</h3>
      <p className='text-xl font-medium text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id sequi officia ex magni provident asperiores voluptate ullam architecto minus maxime?</p>
    </div>
    <div className='text-6xl'>
      < MdArrowOutward />
    </div>
    </div>
  )
}

export default LeftContent