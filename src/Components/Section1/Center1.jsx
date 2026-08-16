import React from 'react'
import Lefttext from './lefttext'
import Rightcontent from './rightcontent'

const Center1 = (props) => {
  return (
    <div className='py-3 px-6 text-black h-[90vh] flex justify-between items-center  '>
      <Lefttext />
      <Rightcontent users={props.users} />
    </div>
  )
}

export default Center1
