

import React from 'react'

const Navbar = () => {
    return (    
        <>
            <div className='w-full h-20  flex fixed bg-white'>
                <div className='w-[14%]  h-full p-5'>
                    <img className='object-cover w-full h-full' src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=900/assets/ui/print/bl_logo_web.png" alt="" />
                </div>
                <div className='w-[20%]  h-full flex items-center justify-center flex-col '>
                    <h2 className='font-bold'>Delivery in 17 minutes</h2>
                    <p className='text-sm'>B62, Pocket B, South City I, Sector...</p>
                </div >
                <div className='w-[50%]  flex items-center justify-center'>
<input type="text"  placeholder='Search Item' className='bg-black/5 border w-[90%] h-10 pl-5 rounded-xl'/>
                </div>
                <div className=' flex items-center justify-center gap-3.5 w-[16%] font-semibold '>
                    <button className='bg-white px-5 py-2.5 rounded-xl'>Login</button>
                    <button className='bg-black/45 text-amber-50 px-5 py-2.5 rounded-xl'>My Card</button>
                </div>

            </div>
        </>
    )
}



export default Navbar
