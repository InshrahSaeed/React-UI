import React from 'react'
import Rightcardcontent from './rightcardcontent'

const Card = (props) => {
  return (
   
    <div className='h-full w-60 bg-gray-200 rounded-4xl overflow-hidden relative shrink-0'>
        <img className='h-full w-full object-cover' src={props.img} /> 
        <Rightcardcontent tag={props.tag} />
        
    </div>     
  )
}

export default Card
