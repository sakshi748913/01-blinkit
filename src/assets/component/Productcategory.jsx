import React from 'react'

const Productcategory = (props) => {
  return (
  <div className='w-32 h-44 ' > 
  <img className='w-full h-full object-cover hover:scale-105 transition-all cursor-pointer' src={props.img} alt="" />
  </div>
    
  )
}

export default Productcategory
