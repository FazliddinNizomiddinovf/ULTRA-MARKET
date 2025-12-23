import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Data from "../Dates/DataJson";
import { Link, NavLink } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import "react-loading-skeleton/dist/skeleton.css";
import { useTranslation } from 'react-i18next';

export default function Home({ isloading }) {
    const { t } = useTranslation();
    const notbooks = Data.slice(52, 56)
    const ktiob = Data.slice(96, 100)
    const texnika = Data.slice(102, 106)
    const telefon = Data.slice(106, 110)
    const quloqchin = Data.slice(110, 118)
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
    const apis = Data.slice(0, 4);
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
    const slides = [
        {
            type: 'content',
            content: (
                <div className='w-full  max-lxx:h-[300px] h-[400px] bg-gray-100 dark:bg-[#0e1a47] max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className='px-5 flex gap-3 justify-center h-[100%] items-center'>
                        <img className='h-[198px] max-xs:hidden object-cover cursor-pointer max-lxx:h-[80px] max-md:hidden' src="/marketing.png" alt="Ultra Market" />
                        <div className='max-md:text-center'>
                            <h1 className='text-3xl font-semibold mb-3 text-[#004aad] dark:text-[#2663EB]  max-xs:text-lg max-xs:text-center max-lxx:text-lg'>{t("ultra")}</h1>
                            <p className='font-normal mb-3 dark:text-white max-xs:text-center text-sm'>{t("uyinchoqlar")}</p>
                            <NavLink to='/mahsulotlar'><button className='px-4 py-3 dark:bg-[#2663EB]  max-lxx:px-2 max-lxx:py-2 max-lxx:text-base rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                        </div>
                    </div>
                </div>
            )
        },
        {
            type: 'content',
            content: (
                <div className='w-full  max-lxx:h-[300px] h-[400px] bg-gray-100 dark:bg-[#11215b] max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className='px-5 flex justify-center gap-10 h-[100%] items-center'>
                        <img className='h-[350px] translate-y-14 max-xs:hidden object-cover cursor-pointer max-lxx:h-[80px] max-md:hidden' src="/mahsulotyarat.png" alt="Ultra Market" />
                        <div className='max-md:text-center'>
                            <h1 className='text-3xl font-semibold mb-3 text-[#004aad] dark:text-[#006efffa] max-xs:text-lg max-xs:text-center max-lxx:text-lg'>{t("mahsulotyaratingsoting")}</h1>
                            <p className='font-normal mb-3 dark:text-white text-[#004aad max-xs:text-center text-sm'>{t("mahsulotlarsoting")}</p>
                            <NavLink to='/products-add'><button className='px-4 dark:bg-[#2663EB] py-3 max-lxx:px-2 max-lxx:py-2 max-lxx:text-base rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("mahsulotyaratish")}</button></NavLink>
                        </div>
                    </div>
                </div>
            )
        },
        {
            type: 'content',
            content: (
                <div className='w-full max-lxx:h-[300px] h-[400px] bg-gray-200 dark:bg-[#0e1a47] overflow-hidden max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className='py-10 px-5 flex  gap-3 justify-between items-center max-lxx:py-20'>
                        <div className='-translate-y-16 max-lxx:translate-y-0 max-md:text-center'>
                            <h1 className='text-4xl text-[#004aad] dark:text-white font-semibold mb-5 max-lxx:text-lg'>{t("salqin")}</h1>
                            <NavLink to='/mahsulotlar'><button className='px-4 py-3 dark:bg-[#2663EB] max-lxx:px-2 max-lxx:py-2 max-lxx:text-base rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                        </div>
                        <img className='w-[450px] max-xs:hidden max-lxx:w-[200px] max-md:hidden' src="/konditsioner.png" alt="Konditsioner" />
                    </div>
                </div>
            )
        },
        {
            type: 'content',
            content: (
                <div className='w-full max-lxx:h-[300px] h-[400px] bg-[#EFEFEF] dark:bg-[#11215b] overflow-hidden max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className='py-10 px-5 flex gap-3 justify-between items-center'>
                        <div className='-translate-y-16 max-lxx:translate-y-0 max-md:text-center'>
                            <h1 className='text-4xl dark:text-white text-[#004aad] font-semibold mb-5 max-lxx:text-lg'>{t("smartsoatlar")}</h1>
                            <NavLink to='/mahsulotlar'><button className='px-4 max-lxx:px-2 dark:bg-[#2663EB] max-lxx:py-2 max-lxx:text-base py-3 rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                        </div>
                        <img className='w-[350px] max-xs:hidden dark:bg-[#11215b] max-lxx:w-[200px] max-md:hidden -translate-y-11 max-lxx:translate-y-0' src="/nines.png" alt="" />
                    </div>
                </div>
            )
        },
        {
            type: 'content',
            content: (
                <div className='w-full max-lxx:h-[300px] h-[400px] bg-[#FCFCFC] dark:bg-[#11215b] overflow-hidden max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className=' px-5 flex gap-3 justify-between items-center'>
                        <div className='-translate-y-28 max-lxx:translate-y-0 max-md:text-center'>
                            <h1 className='text-4xl dark:text-white text-[#004aad] font-semibold mb-5 max-lxx:text-lg'>{t("arzonquloqchinlar")}</h1>
                            <NavLink to='/mahsulotlar'><button className='px-4 dark:bg-[#2663EB] max-lxx:px-2 max-lxx:py-2 max-lxx:text-baseu py-3 rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                        </div>
                        <img className='w-[450px] max-xs:hidde max-lxx:w-[200px] max-lxx:translate-y-0 max-md:hidden' src="/quloqchinwe.png" alt="Konditsioner" />
                    </div>
                </div>
            )
        },
        {
            type: 'content',
            content: (
                <div className='w-full h-[400px] bg-[#10326B] max-lxx:h-[300px] overflow-hidden max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                    <div className='py-10 px-5 flex gap-3 justify-between items-center max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                        <div className='max-md:text-center'>
                            <h1 className='text-4xl text-white font-semibold mb-5 max-lxx:text-lg'>{t("kitoblar")}</h1>
                            <NavLink to='/mahsulotlar'><button className='px-4 py-3 dark:bg-[#2663EB] rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                        </div>
                        <img className='w-[250px] max-xs:hidden max-lxx:w-[100px] max-md:hidden' src="/kafan.jpg" alt="Konditsioner" />
                    </div>
                </div>
            )
        },
    ];

    // const categories = [
    //     "Bollar uchun tovarlar",
    //     "Qishki kiyimlar",
    //     "Smartfonlar",
    //     "Arzon tovarlar",
    //     "Maishiy texnika",
    //     "Ichimliklar",
    //     "Kitoblar",
    //     "Aqlli soatlar"
    // ];

    return (
        <div className="container px-10 py-10 max-lx:py-24 max-mmd:py-28 max-mmd:px-0">
            <div>
                {
                    isloading ? (
                        <Skeleton width="100%" height="400px" borderRadius="16px" />
                    ) : (
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={0}
                            loop={true}
                            allowTouchMove={true}
                            navigation={{
                                nextEl: '.swiper-button-next-custom',
                                prevEl: '.swiper-button-prev-custom',
                            }}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination, Navigation, Autoplay]}
                            className="mySwiper rounded-2xl shadow-md overflow-hidden">
                            {slides.map((slide, index) => (
                                <SwiperSlide key={index} className={`${slide.type === 'content' ? '' : 'overflow-hidden'}`}>
                                    {slide.content}
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )
                }
                <style>{`
                .swiper-button-prev,
                .swiper-button-next {
                    display: none;
                    transform: translateY(-30px);
                }

                .swiper-pagination-bullet {
                    width: 12px;
                    height: 12px;
                    background: rgba(255, 255, 255, 0.5);
                }
                
                .swiper-pagination-bullet-active {
                    background: white;
                }

                .swiper-slide {
                    height: 100%;
                }
            `}</style>
            </div>
            {/* <div className='flex justify-between py-7'>
                {categories.map((category, index) => (
                    <div key={index} className='border border-[#004aad] rounded-xl text-[#004aad] cursor-pointer transition-all duration-500 hover:bg-[#004aad] hover:text-white'>
                        <h1 className='px-3 py-2 font-semibold'>{category}</h1>
                    </div>
                ))}
            </div> */}
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="180px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/smart-watchlar'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("soatlarsmart")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-10 max-xs:block max-xs:justify-center'>
                {
                    isloading ? (
                        [...Array(4)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        apis.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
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
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="220px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/ofis-ishlari-uchun'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("ishlaruchun")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-5'>
                {
                    isloading ? (
                        [...Array(4)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        notbooks.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                <div className="overflow-hidden bg-white cursor-pointer relative">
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
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="115px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/kitoblar'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("kitobs")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-5'>
                {
                    isloading ? (
                        [...Array(4)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        ktiob.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                <div className="overflow-hidden bg-white cursor-pointer relative">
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
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
            {
                isloading ? (
                    <Skeleton width="100%" height="400px" borderRadius="16px" />
                ) : (
                    <div className='my-10'>
                        <div className='w-full rounded-2xl max-lxx:h-[300px] h-[400px] bg-gray-100 dark:bg-[#0e1a47] max-lxx:flex max-lxx:justify-center max-lxx:items-center'>
                            <div className='px-5 flex gap-3 justify-center h-[100%] items-center'>
                                <img className='h-[198px] max-xs:hidden object-cover cursor-pointer max-lxx:h-[80px] max-md:hidden' src="/marketing.png" alt="Ultra Market" />
                                <div className='max-md:text-center'>
                                    <h1 className='text-3xl font-semibold mb-3 text-[#004aad] dark:text-[#2663EB]  max-xs:text-lg max-xs:text-center max-lxx:text-lg'>{t("ultra")}</h1>
                                    <p className='font-normal mb-3 dark:text-white max-xs:text-center text-sm'>{t("uyinchoqlar")}</p>
                                    <NavLink to='/mahsulotlar'><button className='px-4 py-3 dark:bg-[#2663EB]  max-lxx:px-2 max-lxx:py-2 max-lxx:text-base rounded-lg bg-[#004aad] text-white cursor-pointer transition-all duration-300 hover:bg-[#0154c1]'>{t("kurish")}</button></NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="200px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/maishiy-texnikalar'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("maishiytexnika")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-5'>
                {
                    isloading ? (
                        [...Array(4)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        texnika.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                <div className="overflow-hidden bg-white cursor-pointer relative">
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
                                    <h1 className='font-medium cursor-pointer text-[13px] mb-1 dark:text-white line-clamp-2'>{item.title}</h1>
                                    <p className='mb-2 text-[15px] text-[#2663EB]'>{item.price}</p>
                                    <div className='bg-[#ffff00] w-max rounded-lg mb-4'>
                                        <p className='px-1 text-[12px]'>{item.oyprice}</p>
                                    </div>
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="140px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/smartfonlar'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("telefonlar")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-5'>
                {
                    isloading ? (
                        [...Array(4)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        telefon.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                <div className="overflow-hidden bg-white cursor-pointer relative">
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
                                    <h1 className='font-medium cursor-pointer dark:text-white text-[13px] mb-1 line-clamp-2'>{item.title}</h1>
                                    <p className='mb-2 text-[15px] text-[#2663EB]'>{item.price}</p>
                                    <div className='bg-[#ffff00] w-max rounded-lg mb-4'>
                                        <p className='px-1 text-[12px]'>{item.oyprice}</p>
                                    </div>
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
            {
                isloading ? (
                    <div className='py-4'>
                        <Skeleton width="170px" height="35px" borderRadius="6px" />
                    </div>
                ) : (
                    <div className='py-5'>
                        <div className='cursor-pointer'>
                            <Link to={'/quloqchinlar'}>
                                <span className='flex items-center'>
                                    <h1 className='text-2xl font-semibold dark:text-white'>{t("quloqchinlar")}</h1>
                                    <svg className='w-6 dark:fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z" />
                                    </svg>
                                </span>
                            </Link>
                        </div>
                    </div>
                )
            }
            <div className='grid grid-cols-4 gap-4 max-xcc:grid-cols-3 max-lx:grid-cols-2 max-lx:gap-20 max-ms:grid-cols-1 max-ms:gap-5'>
                {
                    isloading ? (
                        [...Array(8)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))
                    ) : (
                        quloqchin.map((item, index) => (
                            <div key={index} className='w-[270px] max-xmm:w-[240px] max-xl:w-[270px] dark:border-[#31303D] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
                                <div className="overflow-hidden bg-white cursor-pointer relative">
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
                                    <h1 className='font-medium cursor-pointer text-[13px] mb-1 line-clamp-2 dark:text-white'>{item.title}</h1>
                                    <p className='mb-2 text-[15px] text-[#2663EB]'>{item.price}</p>
                                    <div className='bg-[#ffff00] w-max rounded-lg mb-4'>
                                        <p className='px-1 text-[12px]'>{item.oyprice}</p>
                                    </div>
                                    <Link to={`/product/${item.title}`}>
                                        <div className='w-full bg-[#2663EB] flex gap-1 cursor-pointer items-center py-2 justify-center rounded-md transition-all duration-500 hover:bg-[#0154c1]'>
                                            <button className='bg-transparent text-white text-[18px]'>{t("cartnikurish")}</button>
                                            <svg className='w-4 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L124.8 96L537.5 96C557.5 96 572.6 114.2 568.9 133.9L537.8 299.8C532.1 330.1 505.7 352 474.9 352L171.3 352L176.4 380.3C178.5 391.7 188.4 400 200 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM336 142.4C322.7 142.4 312 153.1 312 166.4L312 200L278.4 200C265.1 200 254.4 210.7 254.4 224C254.4 237.3 265.1 248 278.4 248L312 248L312 281.6C312 294.9 322.7 305.6 336 305.6C349.3 305.6 360 294.9 360 281.6L360 248L393.6 248C406.9 248 417.6 237.3 417.6 224C417.6 210.7 406.9 200 393.6 200L360 200L360 166.4C360 153.1 349.3 142.4 336 142.4z" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
        </div >
    );
}