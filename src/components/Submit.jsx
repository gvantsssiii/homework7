import React from 'react'

export default function Submit({ selected, submitted, onClick }) {
    return (
        <div className="absolute top-[339px] left-[32px] w-[341px] h-[45px]">
            <button
                onClick={onClick}
                disabled={!selected}
                className={`w-full h-full font-bold rounded-[22.5px] max-w-full transition-colors 
                ${submitted ? 'bg-white text-[rgba(19,21,24,1)]' : 'bg-[#fc7620] text-[rgba(19,21,24,1)]'}`}>Submit</button>
        </div>
    )
}
