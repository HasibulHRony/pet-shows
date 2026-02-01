import React, { use, useState } from 'react'
import { FaCartArrowDown, FaRegThumbsUp } from 'react-icons/fa'

export default function PetCard({ pet, cartInfoHandler, addedToCart, liked, setLiked }) {
  const [isLiked, setIsLiked] = useState(false)
  const isDisabled = addedToCart.includes(pet)

  const handleAddedToCart = (pet) => {
    cartInfoHandler(pet)
  }

  const handleLIked = () => {
    if (isLiked) {
      setLiked(prev=>prev-1)
    }
    else {
      setLiked(liked + 1)
    }
    setIsLiked(!isLiked)
  }


  return (
    <div className='border-2 border-gray-500 rounded-sm'>
      <div className='w-[296px] h-[320px] p-4'><img className='w-full h-full rounded-sm' src={pet.img} alt="" /></div>
      <div className='p-2 font-semibold'>
        <h3 className='text-center text-xl'>{pet.name}</h3>
        <div className='flex justify-between text-gray-500'>
          <p>{pet.type}</p>
          <p>Age: {pet.age}</p>
          <p>Vaccine: {pet.vaccinated ? "Yes" : "No"}</p>
        </div>
        <div className='flex justify-between text-gray-500'>
          <p>Color: {pet.color}</p>
          <p>Price: {pet.price}</p>
        </div>
        <div className='text-amber-600 flex text-3xl p-4 justify-between'>
          <button className={isLiked ? "text-blue-500" : ""} onClick={handleLIked}><FaRegThumbsUp /></button>
          <button disabled={isDisabled} className={isDisabled ? "text-gray-300" : ""} onClick={() => handleAddedToCart(pet)}><FaCartArrowDown /></button>
        </div>
      </div>
    </div>
  )
}
