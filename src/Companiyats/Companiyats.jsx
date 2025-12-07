import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import Dates from '../Dates/DataJson'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

export default function Companiyats() {
    const { title } = useParams();
    const filtrs = Dates.find(item =>
        item.title.toLowerCase() === decodeURIComponent(title).toLowerCase()
    );
    const [moth, setmoth] = useState(24)
    const mothe = (e) => {
        setmoth(e)
    }
    const cleanPrice = Number(String(filtrs.price).replace(/[^\d]/g, ""));
    const formatNumber = (num) => {
        return Number(num).toLocaleString("uz-UZ");
    };


    if (!filtrs) {
        return (
            <div className="container py-20">
                <h2 className="text-3xl font-semibold text-red-500">
                    Maʼlumot topilmadi!
                </h2>
            </div>
        );
    }
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("favorites");
        return saved ? JSON.parse(saved) : {};
    });
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);
    const toggleFavorite = (id) => {

        setFavorites(prev => ({
            ...prev,
            [id]: !prev[id]

        }));
    };
    const refsher = useRef(null)
    const goToSlide = (index) => {
        if (refsher.current) {
            refsher.current.slideToLoop(index);
        }
    };

    const [imgCount, setImgCount] = useState(5);

    useEffect(() => {
        const updateSize = () => {
            if (window.innerWidth === 1536) {
                setImgCount(5); // faqat MacBook Air M1
            } else {
                setImgCount(4);
            }
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, []);


    return (
        <div className='container py-10 px-10'>
            <h5 className='text-[23px] mb-5 font-medium'>{filtrs.title}</h5>
            <div className='flex items-center gap-4 justify-between'>
                <div className='w-[780px]'>
                    <Swiper
                        slidesPerView={2}
                        spaceBetween={20}
                        loop={true}
                        navigation={{
                            prevEl: ".slider-prev",
                            nextEl: ".slider-next",
                        }}
                        onSwiper={(swiper) => { refsher.current = swiper }}
                        modules={[Navigation]} className='mb-8 rounded-lg overflow-hidden'>
                        <button className="slider-prev absolute left-0 top-52 z-20 w-[40px] h-[40px] rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                            <ChevronLeft className="w-7 h-7" />
                        </button>
                        <button className="slider-next absolute right-0 top-52 z-20 w-[40px] h-[40px] rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                            <ChevronRight className="w-7 h-7" />
                        </button>
                        {filtrs?.imgs?.slice(0, 4).map((img, i) => (
                            <SwiperSlide key={i} className="rounded-lg overflow-hidden border">
                                <img src={img} className="" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className='border border-[#D7D7D9] rounded-lg'>
                    <div className='py-2 px-2'>
                        <div className='flex justify-between mb-3 w-full'>
                            {filtrs?.imgs?.slice(0, imgCount).map((imgSrc, i) => (
                                <div key={i} onClick={() => goToSlide(i)} className='w-[80px] h-[100px] mb-3 cursor-pointer rounded-lg overflow-hidden border border-gray-300 group'>
                                    <img src={imgSrc} className='w-full h-full object-cover group-hover:scale-110 duration-200' />
                                </div>
                            ))}
                        </div>
                        <h5 className='text-[20px] mb-6 font-medium'>{filtrs.title}</h5>
                        <h1 className='text-[30px] mb-3 font-semibold text-[#0059C1]'>{filtrs.price}</h1>
                        <div className='bg-[#F1F2F5] rounded-lg mb-3'>
                            <div className='py-5 px-5'>
                                <div className='bg-[#E9EAF1] mb-2 rounded-lg'>
                                    <div className=' items-center gap-1 px-1 flex py-2'>
                                        <div onClick={() => mothe(24)} className={`py-1 px-5 rounded-lg text-sm cursor-pointer transition-all duration-300 hover:bg-gray-300 ${moth === 24 ? ' bg-[#025BC1] text-white hover:bg-[#025BC1]' : ''}`}>
                                            24 oy
                                        </div>
                                        <div onClick={() => mothe(12)} className={`py-1 px-5 rounded-lg text-sm cursor-pointer transition-all duration-300 hover:bg-gray-300 ${moth === 12 ? ' bg-[#025BC1] text-white hover:bg-[#025BC1]' : ''}`}>
                                            12 oy
                                        </div>
                                        <div onClick={() => mothe(6)} className={`py-1 px-5 rounded-lg text-sm cursor-pointer transition-all duration-300 hover:bg-gray-300 ${moth === 6 ? ' bg-[#025BC1] text-white hover:bg-[#025BC1]' : ''}`}>
                                            6 oy
                                        </div>
                                        <div onClick={() => mothe(3)} className={`py-1 px-5 rounded-lg text-sm cursor-pointer transition-all duration-300 hover:bg-gray-300 ${moth === 3 ? ' bg-[#025BC1] text-white hover:bg-[#025BC1]' : ''}`}>
                                            3 oy
                                        </div>
                                    </div>
                                </div>
                                <div className='rounded-lg'>
                                    <div className='text-[15px] py-2 font-semibold flex  items-center text-blue-700'>
                                        <div className='py-1 px-3 rounded-l-lg '>
                                            {formatNumber(
                                                moth === 24 ? (cleanPrice / 24).toFixed(1) :
                                                    moth === 12 ? (cleanPrice / 12).toFixed(1) :
                                                        moth === 6 ? (cleanPrice / 6).toFixed(1) :
                                                            moth === 3 ? (cleanPrice / 3).toFixed(1) : ""
                                            )} so'm
                                        </div>
                                        x {moth}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <button className='py-2 px-3 w-full border border-gray-200 rounded-lg'>Sotib olish</button>
                            <div
                                className="w-12 h-10 bg-white border border-gray-400 flex justify-center items-center rounded-lg opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(filtrs.id);
                                }}>
                                <svg
                                    className={`w-6 h-6 transition-colors duration-200 ${favorites[filtrs.id] ? 'text-[#004aad] fill-[#004aad]' : 'text-gray-600 fill-none'}`}
                                    stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}