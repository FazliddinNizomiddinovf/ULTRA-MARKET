import React, { useEffect } from 'react'
import Skeleton from 'react-loading-skeleton'
import Companit from '../../Companit/Companit'
import AOS from "aos";

export default function Boglanish({ isloading }) {
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);
    return (
        <div className='py-10 px-10 max-lx:py-20 max-mmd:py-28 max-mmd:px-0'>
            {
                isloading ? (
                    <Skeleton className=' !absolute !left-0' borderRadius={0} width={'100%'} height={500} />
                ) : (
                    <div className="w-full flex justify-center gap-3 items-center text-center absolute left-0 h-[500px] max-mmd:h-[400px] max-ms:h-[300px] bg-gradient-to-b from-slate-900 to-slate-600">
                        <h1 data-aos="zoom-in" className='text-[70px] font-bold text-white max-mmd:text-[40px] max-xxs:text-[30px]'>Biz bilan</h1>
                        <h1 data-aos="zoom-in" className='text-[70px] text-[#025BC1] font-bold max-mmd:text-[40px] max-xxs:text-[30px]'>bog'lanish</h1>
                    </div>
                )
            }
            <div className='mt-[550px] max-mmd:mt-[330px]'>
                {
                    isloading ? (
                        <div className=' block text-center justify-center items-center'>
                            <Skeleton className=' mb-3' borderRadius={8} width={700} height={50} />
                            <Skeleton className=' mb-2' borderRadius={8} width={900} height={50} />
                            <Skeleton className='mb-10' borderRadius={8} width={400} height={50} />
                        </div>
                    ) : (
                        <div className='text-center'>
                            <h1 data-aos="zoom-in" className='text-[34px] mb-3 text-center font-bold max-mmd:text-[25px] max-xxs:text-[20px]'>Har doim siz bilan aloqa qilishga tayyormiz</h1>
                            <div className="flex justify-center">
                                <p data-aos="zoom-in" className="text-[20px] mb-10 w-[850px] text-center text-gray-500 max-mmd:w-full" >
                                    Agar sizda savollar bo‘lsa, takliflaringiz bo‘lsa yoki biz bilan hamkorlik qilmoqchi
                                    bo‘lsangiz, biz bilan bog‘laning. Sizga tez orada javob beramiz!
                                </p>
                            </div>
                        </div>
                    )
                }
                {
                    isloading ? (
                        <Skeleton width={'100%'} height={500} borderRadius={8} />
                    ) : (
                        <Companit />
                    )
                }
            </div>
        </div>
    )
}
