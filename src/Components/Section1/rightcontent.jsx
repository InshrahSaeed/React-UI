import React from 'react'
import Card from './card'
import Rightcardcontent from './rightcardcontent'

const Rightcontent = (props) => {
  return (
    <div className='h-full w-2/3 p-4 m-4  flex gap-4 flex-nowrap overflow-x-auto overflow-y-hidden '>
      {props.users.map((elem, index) => (
        <Card
          key={index}
          img={elem.img}
          tag={elem.tag}
        />
      ))}
    </div>
  )
}

export default Rightcontent
