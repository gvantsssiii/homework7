import React from 'react'
import pic from '../assets/pic.png'

export default function Submitted({ selectedRating }) {
  return (
    <div className="flex flex-col justify-center items-center h-full px-4 text-center">
      <img src={pic} alt="icon" className="w-[162px] h-[108] mb-6" />
      <p className="w-[193px] h-[32px] rounded-[22.5px] bg-[rgba(38,46,56,1)] text-[#fc7620] mb-6">You selected {selectedRating} out of 5</p>
      <h1 className="text-white text-2xl font-bold mb-2">Thank you!</h1>
      <p className="text-gray-400">We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!</p>
    </div>
  )
}
