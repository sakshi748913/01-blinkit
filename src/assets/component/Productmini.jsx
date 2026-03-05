import React from "react"
import { LuTimerReset } from "react-icons/lu";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
const Productmini = (props) => {
  console.log(props)

  return (
    <div>
      <div className='w-45 h-[40vh] flex flex-col gap-2 border border-gray-300 rounded-xl  px-5 py-2 font-sans cursor-pointer '>
        <img className="hover:scale-110 transition-all" src={props.data.image} alt="" />
        <p className="text-[10px] w-12 bg-gray-100 flex "><LuTimerReset />{props.data.time}</p>
        <h1 className="text-[13px] font-bold">{props.data.name}</h1>
        <h3 className="text-[12px] w-10 bg-gray-100">{props.data.weight}</h3>
        <div className='flex justify-between'>
          <h1 className="text-[13px] font-bold flex"><RiMoneyRupeeCircleFill className="text-[20px]" />{props.data.price}</h1>
          <button className='px-2 py-1 border border-green-400 rounded-[10px]  hover:bg-green-500 w-15'>
            ADD
          </button>
        </div>
      </div>
    </div>
  )
}

export default Productmini
