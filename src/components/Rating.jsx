import React from 'react'

export default function RatingCircle({ value, selected, onClick }) {
    return (
        <button
            onClick={() => onClick(value)}
            className={`w-[51px] h-[51px] rounded-full flex justify-center items-center font-bold transition-colors duration-200
                ${selected ? 'bg-[#fc7620] text-[rgba(19,21,24,1)]' : 'bg-gray-700 text-gray-400 hover:bg-white'}`}>
            {value}
        </button>
    )
}