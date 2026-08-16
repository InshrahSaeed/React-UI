import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Arrow from './arrow'
import Herotext from './herotext'
const Lefttext = () => {
  return (
    <div className='h-full w-1/3 gap-2 p-4 flex flex-col justify-between'>
      <Herotext />  
      <Arrow /> 
    </div>
  )
}

export default Lefttext
