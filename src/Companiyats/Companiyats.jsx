import React from 'react'
import { useParams } from 'react-router-dom'
import Dates from '../Dates/DataJson'

export default function Companiyats() {
    const { title } = useParams();
    const filtrs = Dates.find((item) => item.title === title)

    return (
        <div className='py-10 px-10'>
            <h5 className='my-10 text-[32px] font-medium'>{filtrs?.title}</h5>
            {filtrs && (
                <div>
                    <img src={filtrs.img} alt='' className="w-64 h-64 object-cover" />
                    <p className="text-[#015AC1] text-xl font-semibold">{filtrs.price}</p>
                    <p className="text-gray-600 mt-4">{filtrs.description}</p>
                </div>
            )}
        </div>
    )
}