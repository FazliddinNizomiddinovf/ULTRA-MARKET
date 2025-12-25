import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Skeleton from "react-loading-skeleton";
import { Link } from "react-router-dom";

export default function Saralanganlar({ api, isloading }) {
    const [favorites, setFavorites] = useState({});
    const { t } = useTranslation();
    useEffect(() => {
        const saved = localStorage.getItem("favorites");
        if (saved) {
            setFavorites(JSON.parse(saved));
        }
    }, []);
    const toggleFavorite = (id) => {
        setFavorites(prev => {
            const updated = { ...prev, [id]: !prev[id] };
            localStorage.setItem("favorites", JSON.stringify(updated));
            return updated;
        });
    };
    const SkeletonCard = () => (
        <div className='mb-3'>
            <Skeleton width="285px" height="400px" borderRadius="12px 12px 0px 0px" className="mb-2" />
            <Skeleton width="285px" height="20px" borderRadius="3px" className="mb-2" />
            <Skeleton width="285px" height="20px" borderRadius="3px" className="mb-2" />
            <Skeleton width="100px" height="20px" className="mb-5" />
            <Skeleton width="140px" height="20px" className="mb-5" />
            <Skeleton width="285px" height="45px" borderRadius="6px" />
        </div>
    );
    const likedItems = api.filter(item => favorites[item.id]);

    return (
        <div className="py-10 px-10 max-mmd:py-24 max-mmd:px-3">
            {
                isloading ? (
                    <Skeleton width="250px" height="30px" className="mb-5" />
                ) : (
                    <h1 className="text-2xl font-medium mb-3 max-xxs:text-lg dark:text-white">{t("saralanganmahsulotlar")}</h1>
                )
            }

            {likedItems.length === 0 && (
                <div className='text-center flex w-full justify-center items-center py-20'>
                    {
                        isloading ? (
                            <div>
                                <Skeleton width="170px" height="170px" borderRadius={50} className="mb-5" />
                                <div className="w-[570px] mb-5 max-xxs:w-[320px]">
                                    <Skeleton height={35} borderRadius={10} />
                                </div>
                                <Skeleton width="200px" height="50px" className="mb-5" borderRadius={10} />
                            </div>
                        ) : (
                            <div>
                                <div className='flex justify-center items-center'>
                                    <svg className='w-52 mb-6 flex justify-center items-center fill-[#004aad] max-xxs:w-32 dark:fill-[#2762EA]' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M273 151.1L288 171.8L303 151.1C328 116.5 368.2 96 410.9 96C484.4 96 544 155.6 544 229.1L544 231.7C544 249.3 540.6 267.3 534.5 285.4C512.7 276.8 488.9 272 464 272C358 272 272 358 272 464C272 492.5 278.2 519.6 289.4 544C288.9 544 288.5 544 288 544C272.5 544 257.2 539.4 244.9 529.9C171.9 474.2 32 343.9 32 231.7L32 229.1C32 155.6 91.6 96 165.1 96C207.8 96 248 116.5 273 151.1zM320 464C320 384.5 384.5 320 464 320C543.5 320 608 384.5 608 464C608 543.5 543.5 608 464 608C384.5 608 320 543.5 320 464zM544 464C544 455.2 536.8 448 528 448L400 448C391.2 448 384 455.2 384 464C384 472.8 391.2 480 400 480L528 480C536.8 480 544 472.8 544 464z" /></svg>
                                </div>
                                <h1 className='text-2xl font-semibold mb-3 max-xxs:text-lg dark:text-white'>{t("sizdaxozirchasaralanganmahsulotlarmavjudemas")}</h1>
                                <Link to={'/mahsulotlar'}>
                                    <button className="py-2 px-3 rounded-lg bg-[#004aad] dark:bg-[#2762EA] text-white max-xxs:text-sm">{t("mahsulotlargautish")}</button>
                                </Link>
                            </div>
                        )
                    }
                </div>
            )}
            {likedItems.length > 0 && (
                <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-mmd:gap-5 max-ms:grid-cols-1 max-ms:gap-5'>
                    {
                        isloading ? (
                            [...Array(4)].map((_, i) => (
                                <SkeletonCard key={i} />
                            ))
                        ) : (
                            likedItems.map((item) => (
                                <div className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                    <div className="overflow-hidden cursor-pointer relative">
                                        <img className="w-full object-cover transition-all duration-500 group-hover:scale-105" src={item.img} alt={item.title} />
                                        <div
                                            className="w-10 h-10 bg-white border border-gray-400 absolute top-2 right-2 flex justify-center items-center rounded-lg opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleFavorite(item.id);
                                            }}>
                                            <svg className={`w-6 h-6 transition-colors duration-200 ${favorites[item.id] ? 'text-[#004aad] fill-[#004aad]' : 'text-gray-600 fill-none'}`} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                        </div>
                                    </div>

                                    <div className='p-2'>
                                        <h1 className='font-medium cursor-pointer text-[13px] dark:text-white mb-1 line-clamp-2'>{item.title}</h1>
                                        <p className='mb-2 text-[15px] text-[#2663EB]'>{item.price}</p>
                                        <div className='bg-[#ffff00] w-max rounded-lg mb-4'>
                                            <p className='px-1 text-[12px]'>{item.oyprice}</p>
                                        </div>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>Ko'rish</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )
                    }
                </div>
            )}
        </div>
    );
}
