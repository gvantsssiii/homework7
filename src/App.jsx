
import { useState } from 'react'
import './App.css'
import Submitted from './components/Submitted'
import Rating from './components/Rating'
import Star from './components/Star'
import Texts from './components/Texts'
import Submit from './components/Submit'


function App() {

  const ratings = [1, 2, 3, 4, 5]
  const [selectedRating, setSelectedRating] = useState(null)
  const [submitted, setSubmitted] = useState(false)


  return (
    <div className='min-h-screen bg-[rgba(19,21,24,1)] flex justify-center items-center px-4'>
      <div className='bg-gradient-to-r from-[rgba(35,42,52,1)] to-[rgba(24,30,39,1)] w-[412px] max-w-full h-[416px] rounded-[30px] relative p-6 sm:p-4'>
        {!submitted ? (
          <>
            <Star />
            <Texts />

            <div className="absolute top-[256px] left-[32px] w-[341px] h-[51px] flex justify-between items-center">
              {ratings.map(el => (
                <Rating
                  key={el}
                  value={el}
                  selected={selectedRating === el}
                  onClick={setSelectedRating}
                />
              ))}
            </div>

            <Submit
              selected={selectedRating}
              onClick={() => setSubmitted(true)}
              submitted={submitted}
            />
          </>) : (<Submitted selectedRating={selectedRating} />)}

      </div>
    </div>

  )
}

export default App
