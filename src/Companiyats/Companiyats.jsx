import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Dates from '../Dates/DataJson'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import Skeleton from 'react-loading-skeleton';

export default function Companiyats({ isloading }) {
    const { title } = useParams();
    const [plus, setplus] = useState(1)
    const handleplus = () => {
        setplus(plus + 1)
    }
    const handleminus = () => {
        if (plus > 1) {
            setplus(plus - 1);
        }
    };
    const filtrs = Dates.find(item =>
        item.title.toLowerCase() === decodeURIComponent(title).toLowerCase()
    );
    const cleanPrice = Number(String(filtrs.price).replace(/[^\d]/g, ""));
    const [moth, setmoth] = useState(24)
    const mothe = (e) => {
        setmoth(e)
    }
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
    const refsher = useRef(null);

    const goToSlide = (index) => {
        if (refsher.current) {
            refsher.current.slideTo(index)
        }
    };

    const addtocart = (product) => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existingIndex = cart.findIndex(item => item.id === product.id);
        if (existingIndex !== -1) {
            cart[existingIndex].count += plus;
        } else {
            const newItem = {
                ...product,
                count: plus
            };
            cart.push(newItem);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        window.dispatchEvent(new Event("cartUpdated"));
    };
    return (
        <div className='container py-10 px-10 max-mmd:py-28 max-mmd:px-0'>
            {
                isloading ? (
                    <Skeleton width="800px" height="40px" className='mb-5' borderRadius={8} />
                ) : (
                    <h5 className='text-[23px] mb-5 font-medium dark:text-white'>{filtrs.title}</h5>
                )
            }
            {
                isloading ? (
                    <div className='flex gap-4 justify-between max-mml:block'>
                        <Skeleton width="740px" height="500px" borderRadius={10} />
                        <Skeleton width="400px" height="500px" borderRadius={10} className='max-md:w-[100%]' />
                    </div>
                ) : (
                    <div className='flex gap-4 justify-between max-mml:block'>
                        <div className='w-[780px] max-xmm:w-[650px] max-xcc:hidden max-mml:block max-mml:mb-5 max-lg:w-[600px] max-mmd:w-[550px] max-md:hidden'>
                            <Swiper
                                slidesPerView={2}
                                spaceBetween={20}
                                loop={true}
                                navigation={{
                                    prevEl: ".slider-prev",
                                    nextEl: ".slider-next",
                                }}
                                onSwiper={(swiper) => { refsher.current = swiper }}
                                modules={[Navigation]} className='rounded-lg overflow-hidden'>
                                <button className="slider-prev absolute left-0 max-lg:top-40 max-mml:top-40 max-mmd:top-40 top-52 z-20 w-[40px] h-[40px] rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                                    <ChevronLeft className="w-7 h-7" />
                                </button>
                                <button className="slider-next absolute right-0 max-lg:top-40 max-mml:top-40 max-mmd:top-40 top-52 z-20 w-[40px] h-[40px] rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                                    <ChevronRight className="w-7 h-7" />
                                </button>
                                {filtrs?.imgs?.slice(0, 4).map((img, i) => (
                                    <SwiperSlide key={i} className="rounded-lg dark:border-[#31303D] overflow-hidden border">
                                        <img src={img} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                        <div className='w-[400px] hidden max-xcc:block max-lx:w-[350px] max-lxx:w-[300px] max-mml:hidden max-md:block max-md:mb-7 max-md:w-full'>
                            <Swiper
                                slidesPerView={1}
                                spaceBetween={20}
                                loop={true}
                                navigation={{
                                    prevEl: ".slider-prev",
                                    nextEl: ".slider-next",
                                }}
                                modules={[Navigation]} className='rounded-lg overflow-hidden'>
                                <button className="slider-prev absolute max-xcc:top-40 left-0 top-52 z-20 w-[40px] h-[40px] max-md:top-52 max-xs:top-48 rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                                    <ChevronLeft className="w-7 h-7" />
                                </button>
                                <button className="slider-next absolute max-xcc:top-40 right-0 top-52 z-20 w-[40px] h-[40px] max-md:top-52 max-xs:top-48 rounded-full bg-gray-600/20 border border-white text-white flex items-center justify-center">
                                    <ChevronRight className="w-7 h-7" />
                                </button>
                                {filtrs?.imgs?.slice(0, 4).map((img, i) => (
                                    <SwiperSlide key={i} className="rounded-lg dark:border-[#31303D] overflow-hidden border">
                                        <img src={img} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        <div className='border border-[#D7D7D9] dark:bg-[#1E293B] dark:border-[#1E293B] rounded-lg'>
                            <div className='py-2 px-2'>
                                <div className='flex gap-3 w-full'>
                                    {filtrs?.imgs?.slice(0, 4).map((imgSrc, i) => (
                                        <div key={i} onClick={() => goToSlide(i)} className='w-[80px] dark:border-[#5c5b6a] h-[100px] max-xc:w-[50px] max-xc:h-[80px] mb-3 max-mml:w-[100px] max-xxs:w-full cursor-pointer rounded-lg overflow-hidden border border-gray-300 group'>
                                            <img src={imgSrc} className='w-full h-full object-cover group-hover:scale-110 duration-200' />
                                        </div>
                                    ))}
                                </div>
                                <h5 className='text-[20px] mb-1 font-medium dark:text-white'>{filtrs.title}</h5>
                                <h1 className='text-[30px] mb-3 font-semibold text-[#0059C1] dark:text-[#2762EA]'>{formatNumber(cleanPrice * plus)} so'm</h1>
                                <div className='flex mb-3 justify-between items-center py-2 px-2 dark:border-[#5c5b6a] border border-gray-400 rounded-lg'>
                                    <div onClick={handleminus} className='cursor-pointer p-3 flex items-center justify-center bg-gray-300 rounded-lg'><svg className='w-5 fill-gray-600' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z" /></svg></div>
                                    <h1 className='text-2xl font-medium dark:text-white'>{plus}</h1>
                                    <div onClick={handleplus} className='cursor-pointer p-3 flex items-center justify-center bg-gray-300 rounded-lg'><svg className='w-5 fill-gray-600' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" /></svg></div>
                                </div>
                                <div className='bg-[#F1F2F5] rounded-lg mb-3 dark:bg-gray-700'>
                                    <div className='py-3 px-5 max-xmm:py-2 max-xmm:px-3'>
                                        <div className='bg-[#E9EAF1] dark:bg-[#1e293bb3] mb-3 rounded-lg'>
                                            <div className=' items-center gap-1 px-1 flex py-2'>
                                                <div onClick={() => mothe(24)} className={`py-2 w-full dark:text-gray-300 text-center font-medium rounded-lg text-sm cursor-pointer transition-all duration-300 dark:hover:bg-gray-500 dark:hover:text-white hover:bg-gray-300 max-xmm:px-2 ${moth === 24 ? ' bg-[#025BC1] dark:bg-[#3C82F5] dark:hover:bg-[#3C82F5] dark:text-white text-white hover:bg-[#025BC1]' : ''}`}>
                                                    24 oy
                                                </div>
                                                <div onClick={() => mothe(12)} className={`py-2 w-full dark:text-gray-300 text-center font-medium rounded-lg text-sm cursor-pointer transition-all duration-300 dark:hover:bg-gray-500 dark:hover:text-white hover:bg-gray-300 max-xmm:px-2 ${moth === 12 ? ' bg-[#025BC1] dark:bg-[#3C82F5] dark:hover:bg-[#3C82F5] dark:text-white text-white hover:bg-[#025BC1]' : ''}`}>
                                                    12 oy
                                                </div>
                                                <div onClick={() => mothe(6)} className={`py-2 w-full dark:text-gray-300 text-center font-medium rounded-lg text-sm cursor-pointer transition-all duration-300 dark:hover:bg-gray-500 dark:hover:text-white hover:bg-gray-300 max-xmm:px-2 ${moth === 6 ? ' bg-[#025BC1] dark:bg-[#3C82F5] dark:hover:bg-[#3C82F5] dark:text-white text-white hover:bg-[#025BC1]' : ''}`}>
                                                    6 oy
                                                </div>
                                                <div onClick={() => mothe(3)} className={`py-2 w-full dark:text-gray-300 text-center font-medium rounded-lg text-sm cursor-pointer transition-all duration-300 dark:hover:bg-gray-500 dark:hover:text-white hover:bg-gray-300 max-xmm:px-2 ${moth === 3 ? ' bg-[#025BC1] dark:bg-[#3C82F5] dark:hover:bg-[#3C82F5] dark:text-white text-white hover:bg-[#025BC1]' : ''}`}>
                                                    3 oy
                                                </div>
                                            </div>
                                        </div>
                                        <div className='rounded-lg'>
                                            <Link to={'/term'}
                                                state={{
                                                    plus: plus,
                                                    price: cleanPrice,
                                                    title: title
                                                }}>
                                                <div className='text-[15px] cursor-pointer dark:text-white font-semibold flex gap-2 items-center text-blue-700'>
                                                    <div className='py-1 px-3 max-xmm:px-2 text-white bg-[#025BC1] dark:bg-[#3C82F5] rounded-lg'>
                                                        {formatNumber(
                                                            moth === 24 ? (cleanPrice / 24).toFixed(1) :
                                                                moth === 12 ? (cleanPrice / 12).toFixed(1) :
                                                                    moth === 6 ? (cleanPrice / 6).toFixed(1) :
                                                                        moth === 3 ? (cleanPrice / 3).toFixed(1) : ""
                                                        )} so'm
                                                    </div>
                                                    x {moth}
                                                </div>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex gap-4'>
                                    <button onClick={() => addtocart(filtrs)} className='py-2 px-3 w-full border dark:text-white dark:bg-[#2762EA] dark:border-none border-gray-200 rounded-lg'>Sotib olish</button>
                                    <div
                                        className="w-12 h-10 bg-white border border-gray-400 dark:bg-[#2762EA] dark:opacity-none dark:border-none flex justify-center items-center rounded-lg opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFavorite(filtrs.id);
                                        }}>
                                        <svg
                                            className={`w-6 h-6 transition-colors duration-200 dark:text-white ${favorites[filtrs.id] ? 'text-[#004aad] fill-[#004aad] dark:text-white dark:fill-white' : 'text-gray-600 fill-none'}`}
                                            stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    )
}