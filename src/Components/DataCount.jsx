import React from 'react'
import { TbXboxX } from 'react-icons/tb'

export default function DataCount({liked, addedToCart, cartCancelHandler}) {
    return (
        <div className='max-w-7xl mx-auto px-2 pt-2 text-right text-lg font-semibold text-amber-600 pr-2'>
            <p>Liked: {liked}</p>
            <p>Added To Cart: {addedToCart.length}</p>
            <div className='flex justify-end'>
                {addedToCart.map(item => <div key={item.id} className='w-8 h-8 m-2'><TbXboxX onClick={() => cartCancelHandler(item)} /><img className='w-6 h-6' src={item.img}></img></div>)}
            </div>
        </div>
    )
}
