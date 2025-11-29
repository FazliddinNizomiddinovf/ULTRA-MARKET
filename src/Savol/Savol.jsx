import React, { useEffect } from 'react'
import Companit from '../Companit/Companit.jsx'
import AOS from "aos";
import "aos/dist/aos.css";
import Skeleton from 'react-loading-skeleton';

export default function Savol({ isloading }) {
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);
    return (
        <div className='py-10 px-10 overflow-hidden'>
            {
                isloading ? (
                    <Skeleton className='mb-5' width={'100%'} height={400} borderRadius={8} />
                ) : (
                    <div  className='mb-5 savol rounded-lg z-10 overflow-hidden'>
                        <div className='py-5 px-5'>
                            <img data-aos="fade-right" className='w-[300px] mb-7' src="/logoma.png" alt="" />
                            <h1 data-aos="fade-right" className='text-white text-4xl mb-7 w-[500px] font-semibold'>Ultra Market — Savollar ko‘pmi? Javoblar shu sahifada!</h1>
                            <p data-aos="fade-right" className='text-white w-[700px]'>Ultra Market do‘konida xarid qilayotganingizda sizga kerak bo‘lishi mumkin bo‘lgan eng muhim ma'lumotlarni bir joyga to‘pladik. Mahsulotlarimiz, yetkazib berish tartibi, qaytarish siyosati va boshqa savollar bo‘yicha tez-tez so‘raladigan javoblarni bu yerda topishingiz mumkin.</p>
                        </div>
                    </div>
                )
            }
            <div className='mb-10'>
                {
                    isloading ? (
                        <div className='text-center mb-10 flex justify-center items-center'>
                            <Skeleton width={530} height={30} borderRadius={8} />
                        </div>
                    ) : (
                        <div className='text-center mb-10' data-aos="fade-right">
                            <h1 data-aos="fade-right" className='text-2xl font-semibold'>Hamma market buyicha beriladigan kub savollar</h1>
                        </div>
                    )
                }
                {
                    isloading ? (
                        <div className='grid grid-cols-2 gap-5 items-center'>
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                            <Skeleton width={570} height={50} borderRadius={8} />
                        </div>
                    ) : (
                        <div className='grid grid-cols-2 gap-5 items-center'>
                            <div data-aos="fade-right" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Bu sayt haqiqiy mahsulotlarni sotadimi?</h1>
                            </div>
                            <div data-aos="fade-left" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Saytdagi mahsulotlar qayerdan olinadi?</h1>
                            </div>
                            <div data-aos="fade-right" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Nega ushbu sayt ochilgan?</h1>
                            </div>
                            <div data-aos="fade-left" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Buyurtma bersam, menga mahsulot keladimi?</h1>
                            </div>
                            <div data-aos="fade-right" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Saytning backend qismi ishlayaptimi?</h1>
                            </div>
                            <div data-aos="fade-left" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Nega bu saytga "Ultra Market" deb nom qo‘yilgan?</h1>
                            </div>
                            <div data-aos="fade-right" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Mahsulotlarni “yoqtirish”, “savatga qo‘shish”, “filtrlash” funksiyalari nima qiladi?</h1>
                            </div>
                            <div data-aos="fade-left" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Bu saytni kim yaratgan?</h1>
                            </div>
                            <div data-aos="fade-right" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Sayt qaysi Kompaniya orqali yaratilgan?</h1>
                            </div>
                            <div data-aos="fade-left" className='rounded-lg border border-gray-400 hover:underline transition-all duration-300 cursor-pointer'>
                                <h1 className='py-3 px-3 font-semibold transition-all duration-600'>Bu sayt kelajakda haqiqiy onlayn do‘konga aylantiriladimi?</h1>
                            </div>
                        </div>
                    )
                }
            </div>
            <div>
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
