import React from 'react'
import { Link } from 'react-router-dom'

export default function Savat() {
  return (
    <div className='py-10 flex justify-center items-center px-10'>
      <div>
        <div className='flex justify-center items-center mb-7'>
          <img className='w-[400px]' src="/savatnone.png" alt="" />
        </div>
        <h1 className='font-semibold mb-4 text-xl text-gray-600'>Sizning savatingizda xozircha mahsulotlar mavjud emas</h1>
        <Link to={'/mahsulotlar'} className='flex justify-center items-center'><button className='py-2 px-4 rounded-lg bg-blue-600 text-white'>Mahsulot qushish</button></Link>
      </div>
    </div>
  )
}
