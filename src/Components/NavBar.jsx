import React from 'react'
import { FaClock } from 'react-icons/fa'
import { GiSelfLove } from 'react-icons/gi'
import { IoIosSend } from 'react-icons/io'
import { IoHome, IoSearchSharp } from 'react-icons/io5'
import logoImg from "/petLogo.jpg"

export default function NavBar() {
    return (
        <div className='bg-purple-400 gap-1 p-1'>
            <div className='max-w-7xl mx-auto flex justify-between p-1 items-center'>
                <div><h2 className='playwriteInGuides text-xl md:text-2xl'>PetShows</h2></div>
                <div><input placeholder="search" className="w-[140px] md:w-[245px] rounded-xl lg:w-[320px] border-2 p-1.5 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                </div>
                <ul className='flex gap-1 md:gap-4 justify-center items-center'>
                    <li><IoHome  className='w-6 h-6'/></li>
                    <li><IoIosSend  className='w-6 h-6'/></li>
                    <li><FaClock  className='w-6 h-6'/></li>
                    <li><GiSelfLove  className='w-6 h-6'/></li>
                    <li><img className='w-10 h-10 rounded-full' src={logoImg} /></li>
                </ul>
            </div>
        </div>
    )
}
