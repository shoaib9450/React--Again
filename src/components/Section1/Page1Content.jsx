import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = () => {
  return (
    <div className='flex py-3 gap-10 px-18 bg-white h-[70vh] justify-between'>
        <LeftContent/>
        <RightContent/>
    </div>
  )
}

export default Page1Content