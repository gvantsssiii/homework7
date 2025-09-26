import React from 'react'
import { StarIcon } from '@heroicons/react/24/solid'

export default function Star() {
    return (
        <div className="absolute top-6 left-6 bg-gray-700 p-4 rounded-full flex justify-center items-center">
            <StarIcon className="w-6 h-6 text-orange-500" />
        </div>
    )
}