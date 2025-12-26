import React from 'react'
import Skeleton from 'react-loading-skeleton'
import { Link } from 'react-router-dom'

export default function Notfound({ isloading }) {
    return (
        <>
            {
                isloading ? (
                    <div className="fixed inset-0 z-50">
                        <Skeleton className="w-full h-full" />
                    </div>
                ) : (
                    <div className=' absolute overflow-hidden top-0 left-0 z-50 w-full h-full bg-[#1E1E20]'>
                        <div className='flex justify-center items-center text-center w-full h-full bg-[#1e1e20dd]'>
                            <div>
                                <div className='container flex mb-20 -z-40 items-center justify-center text-center'>
                                    <svg width="173" height="205" viewBox="0 0 173 205" fill="#025BC2" xmlns="http://www.w3.org/2000/svg" aria-label="icon" class="inline-flex error-four -mb-4 w-14 sm:w-auto"><path d="M172.218 166V129.496H141.018V0.639984H116.682L0.929688 153.832V166H99.5217V205H141.018V166H172.218ZM99.5217 129.496H59.2737L99.5217 75.52V129.496Z" fill="white"></path></svg>
                                    <svg width="270" className='transition-all max-ll:w-[90px] duration-300 animate' xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 640 640"><path d="M168.1 531.1L156.9 540.1C153.7 542.6 149.8 544 145.8 544C136 544 128 536 128 526.2L128 256C128 150 214 64 320 64C426 64 512 150 512 256L512 526.2C512 536 504 544 494.2 544C490.2 544 486.3 542.6 483.1 540.1L471.9 531.1C458.5 520.4 439.1 522.1 427.8 535L397.3 570C394 573.8 389.1 576 384 576C378.9 576 374.1 573.8 370.7 570L344.1 539.5C331.4 524.9 308.7 524.9 295.9 539.5L269.3 570C266 573.8 261.1 576 256 576C250.9 576 246.1 573.8 242.7 570L212.2 535C200.9 522.1 181.5 520.4 168.1 531.1zM288 256C288 238.3 273.7 224 256 224C238.3 224 224 238.3 224 256C224 273.7 238.3 288 256 288C273.7 288 288 273.7 288 256zM384 288C401.7 288 416 273.7 416 256C416 238.3 401.7 224 384 224C366.3 224 352 238.3 352 256C352 273.7 366.3 288 384 288z" /></svg>
                                    <svg width="173" height="205" viewBox="0 0 173 205" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="icon" class="inline-flex error-four -mb-4 w-14 sm:w-auto"><path d="M172.218 166V129.496H141.018V0.639984H116.682L0.929688 153.832V166H99.5217V205H141.018V166H172.218ZM99.5217 129.496H59.2737L99.5217 75.52V129.496Z" fill="white"></path></svg>
                                </div>
                                <div className='text-2xl font-medium mt-10 max-xxs:mt-5 mb-5'>
                                    <h1 className='text-white'>Bunday sahifa topilmadi</h1>
                                </div>
                                <div>
                                    <Link to={'/'}><button className='py-2 px-3 bg-blue-600 text-white rounded-lg'>Bosh sahifaga qaytish</button></Link>
                                </div>
                            </div>
                        </div>
                        <div className='glow-circle container absolute top-0 left-0 z-20 blur-[200px] opacity-100 rounded-full bg-[#045CC1] shadow-[#045CC1] w-[300px] h-[300px]'></div>
                        <div className='glow-circle container absolute z-20 bottom-0 blur-[200px] opacity-100 rounded-full right-0 bg-pink-400 shadow-pink-400 w-[300px] h-[300px]'></div>
                    </div>
                )
            }
        </>
    )
}
