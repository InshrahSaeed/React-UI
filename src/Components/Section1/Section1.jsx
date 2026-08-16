import react from 'react'
import Navbar from './Navbar'
import Center1 from './Center1'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full '>
      <Navbar />
      <Center1 users={props.users} />
    </div>
  )
}

export default Section1 
    