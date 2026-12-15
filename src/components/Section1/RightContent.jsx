import React from 'react'
import RightCard from './RightCard'
import RightCard2 from './RightCard2'
import RightContent3 from './RightContent3'
const RightContent = () => {
  return (
    <div className='h-full w-2/3  flex flex-row'> 
    
      <RightCard/>
       <RightCard2/>
        <RightContent3/>
     </div>
  )
}

export default RightContent