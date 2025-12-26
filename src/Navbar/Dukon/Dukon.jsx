import 'swiper/css';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from "swiper/modules";
import Skeleton from 'react-loading-skeleton';
import Comment from '../../Companit/Companit.jsx'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
import Map from '../../Map/Map.jsx';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function Dukon({ isloading }) {
    const { t } = useTranslation();
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);

    const yetkazibberish = [
        { "name": `${t("yetkazibberishdahmmasiyaxshi")}` },
        { "name": `${t("mijozlarjudakup")}` },
        { "name": `${t("dukonarzonvasifatli")}` },
        { "name": `${t("chegirmalar30%gacha")}` },
        { "name": `${t("dukon100%ishonchli")}` },
        { "name": `${t("tovarlaryaroqli")}` },
        { "name": `${t("300danortiqmahsulotlar")}` }
    ]
    return (
        <div className='py-10 px-10 max-lx:py-20 max-mmd:py-24 max-mmd:px-0'>
            <div className='text-center mb-10'>
                {
                    isloading ? (
                        <div>
                            <Skeleton width={'180px'} className='mb-3' height={30} borderRadius={5} />
                            <Skeleton width={'690px'} height={30} borderRadius={5} />
                        </div>
                    ) : (
                        <div>
                            <h1 data-aos="zoom-in" className='text-2xl font-semibold text-center mb-3 dark:text-white'>{t("dukonhaqida")}</h1>
                            <p data-aos="zoom-in" className='dark:text-white' >{t("platdormamizsinovjarayonida")}</p>
                        </div>
                    )
                }
            </div>
            {
                isloading ? (
                    <div className="grid grid-cols-3 gap-10 mb-10 max-lx:grid-cols-2 max-md:grid-cols-1">
                        <Skeleton className='w-full h-[100px] rounded-lg max-sm:h-[90px]' />
                        <Skeleton className='w-full h-[100px] rounded-lg max-sm:h-[90px]' />
                        <Skeleton className='w-full h-[100px] rounded-lg max-sm:h-[90px]' />
                    </div>
                ) : (
                    <div data-aos="fade-right" className='grid grid-cols-3 gap-10 mb-10 max-lx:grid-cols-2 max-md:grid-cols-1'>
                        <div className='border border-gray-200 shadow-md rounded-lg'>
                            <div className='py-5 px-5'>
                                <h1 className='mb-2 text-lg font-semibold dark:text-white'>{t("uzbekistonbuylabyetkazibberamiz")}</h1>
                                <p className='text-sm text-gray-500 dark:text-gray-300'>{t("buyurtmanigizniengqisqayetkazibberish")}</p>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className='border border-gray-200 shadow-md rounded-lg'>
                            <div className='py-5 px-5'>
                                <h1 className='mb-2 text-lg font-semibold dark:text-white'>{t("ishonchlidukon")}</h1>
                                <p className='text-sm text-gray-500 dark:text-gray-300'>{t("dukonimizdatovarlarimizarzon")}</p>
                            </div>
                        </div>
                        <div data-aos="fade-left" className='border border-gray-200 shadow-md rounded-lg'>
                            <div className='py-5 px-5'>
                                <h1 className='mb-2 text-lg font-semibold dark:text-white'>{t("mijozlarqullabquvatlovi")}</h1>
                                <p className='text-sm text-gray-500 dark:text-gray-300'>{t("sizuchunhardoimonlain")}</p>
                            </div>
                        </div>
                    </div>
                )
            }

            <div className='mb-10'>
                {
                    isloading ? (
                        <div className='text-center'>
                            <Skeleton width={250} height={35} className='mb-5' borderRadius={5} />
                            <Skeleton width={'100%'} height={600} borderRadius={12} />
                        </div>
                    ) : (
                        <div>
                            <h1 data-aos="fade-right" className='mb-5 text-2xl font-semibold text-center dark:text-white'>{t("bizningmanzil")}</h1>
                            <iframe className='w-full h-[600px] max-md:h-[400px] rounded-xl' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3095.511705081073!2d66.89108047566408!3d39.117585771677966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4cbb686357ed39%3A0xfd13d5677a926088!2sIqtidor%20IT%20Academy!5e0!3m2!1suz!2s!4v1764176496078!5m2!1suz!2s" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    )
                }
            </div>
            <div className='mb-10' data-aos="fade-right">
                {
                    isloading ? (
                        <div className="grid grid-cols-3 gap-10 mb-10 max-lg:grid-cols-2 max-md:grid-cols-1">
                            <Skeleton className="w-full h-[100px] rounded-lg" />
                            <Skeleton className="w-full h-[100px] rounded-lg max-md:hidden" />
                            <Skeleton className="w-full h-[100px] rounded-lg max-md:hidden" />
                        </div>
                    ) : (
                        <div>
                            <div className='max-lg:hidden'>
                                <Swiper
                                    slidesPerView={3}
                                    spaceBetween={35}
                                    pagination={{
                                        clickable: true,
                                        el: ".custom-pagination"
                                    }}
                                    autoplay={{
                                        delay: 2000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    modules={[Pagination, Autoplay]}
                                    loop={true}
                                    className="mySwiper rounded-lg"
                                >
                                    {yetkazibberish.map((item) => (
                                        <SwiperSlide >
                                            <div className='border border-gray-200 rounded-lg'>
                                                <div className='py-5 px-5'>
                                                    <h1 className='mb-2 text-base text-gray-600 font-semibold dark:text-white'>{item.name}</h1>
                                                    <div className='flex gap-1'>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-gray-400 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z" /></svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            <div className=' hidden max-lg:block max-md:hidden'>
                                <Swiper
                                    slidesPerView={2}
                                    spaceBetween={35}
                                    pagination={{
                                        clickable: true,
                                        el: ".custom-pagination"
                                    }}
                                    autoplay={{
                                        delay: 2000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    modules={[Pagination, Autoplay]}
                                    loop={true}
                                    className="mySwiper rounded-lg"
                                >
                                    {yetkazibberish.map((item) => (
                                        <SwiperSlide >
                                            <div className='border border-gray-200 rounded-lg'>
                                                <div className='py-5 px-5'>
                                                    <h1 className='mb-2 text-base text-gray-600 font-semibold dark:text-white'>{item.name}</h1>
                                                    <div className='flex gap-1'>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-gray-400 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z" /></svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            <div className=' hidden max-md:block'>
                                <Swiper
                                    slidesPerView={1}
                                    spaceBetween={35}
                                    pagination={{
                                        clickable: true,
                                        el: ".custom-pagination"
                                    }}
                                    autoplay={{
                                        delay: 2000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    modules={[Pagination, Autoplay]}
                                    loop={true}
                                    className="mySwiper rounded-lg"
                                >
                                    {yetkazibberish.map((item) => (
                                        <SwiperSlide >
                                            <div className='border border-gray-200 rounded-lg'>
                                                <div className='py-5 px-5'>
                                                    <h1 className='mb-2 text-base text-gray-600 font-semibold dark:text-white'>{item.name}</h1>
                                                    <div className='flex gap-1'>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-[#015AC1] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                        <svg className='w-5 fill-gray-400 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z" /></svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                    )
                }
            </div>
            {
                isloading ? (
                    <Skeleton width={'100%'} height={500} borderRadius={8} />
                ) : (
                    <div>
                        <Comment />
                    </div>
                )
            }
        </div>
    );
}