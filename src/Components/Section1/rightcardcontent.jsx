import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div>
        <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between  '>
            <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-bold '>1</h2>
            <div>
                <p className='text-lg leading-normal text-white'>lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                <div className='flex justify-between mt-4'>
                    <button className='bg-blue-500 text-white px-8 py-2  font-medium rounded-full'>{props.tag}</button>
                    <button className='bg-gray-300 text-gray-700 px-4 py-2 font-medium rounded-full'><i className="ri-arrow-right-up-line"></i></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Rightcardcontent
