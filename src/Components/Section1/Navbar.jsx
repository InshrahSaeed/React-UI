import react from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-800 text-white text-xs tracking-wider'>
      <h4 className='bg-black text-white uppercase px-6 py-3 rounded-full'>target audience</h4>
      <button className='bg-gray-200 text-black font-bold py-2 px-4 rounded-full tracking-wider text-xs uppercase'>
        digital banking platform
      </button>
    </div>
  )
}

export default Navbar