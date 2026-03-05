import React from 'react'

const Productcard = (props) => {
  return (
    <div className='w-83 h-full flex hover:scale-104 transition-all cursor-pointer'>
    <img className='w-full h-full object-cover rounded-2xl' src={props.img} alt="" />
    </div>
  )
}

export default Productcard
