import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import Companit from '../../Companit/Companit';
import Marquee from "react-fast-marquee";
import Skeleton from 'react-loading-skeleton';

export default function Bizhaqimizda({ isloading }) {
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);
    return (
        <div className='py-10 px-10 overflow-hidden max-lx:py-20 max-mmd:py-28 max-mmd:px-0'>
            {
                isloading ? (
                    <Skeleton className='mb-10 !absolute left-0' width={'100%'} height={520} />
                ) : (
                    <div className="w-full bg-cover bg-center mb-10 absolute left-0 bg-no-repeat bg-[url('/dastur.png')]">
                        <div className="absolute inset-0 bg-black/70"></div>
                        <div className='flex relative container z-10 px-14 py-8 max-mmd:px-5 justify-between items-center'>
                            <div data-aos="fade-right">
                                <img className='w-[250px] mb-5 max-ms:w-[150px]' src="/logoma.png" alt="" />
                                <h1 className='text-white text-[40px] mb-5 font-semibold'>Ultra Market haqida:</h1>
                                <p className='w-[600px] mb-5 text-white font-semibold max-xc:w-full'>Ultra Market — bu zamonaviy texnologiyalar bilan jihozlangan, ishonchli va qulay onlayn xarid qilish platformasi. Biz sizga kundalik hayotda zarur bo‘lgan eng so‘nggi smartfonlar, noutbuklar, gadjetlar va boshqa turdagi texnika mahsulotlarini arzon narxlarda taqdim etamiz.</p>
                                <p className='w-[750px] mt-3 text-white font-semibold max-xc:w-full'>Ultra Market — bu 2025-yilning boshlarida ishga tushirilgan zamonaviy elektron do‘kon bo‘lib, foydalanuvchilarga telefonlar, noutbuklar, gadjetlar va boshqa turdagi texnikalarni qulay va ishonchli tarzda xarid qilish imkonini beradi. Loyiha yosh dasturchi <span className='font-semibold cursor-pointer text-[#015AC1]'> Fazliddin Nizomiddinov </span> tomonidan ishlab chiqilgan bo‘lib, mijozlarga qulaylik, tezkor xizmat va zamonaviy interfeysni taqdim etish maqsadida yaratilgan.</p>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className='mt-[550px] mb-14 max-mmd:mt-[600px] max-xxl:mt-[630px] max-xxs:mt-[745px] max-xs:mt-[780px]'>
                {
                    isloading ? (
                        <div className='flex justify-center items-center'>
                            <Skeleton className='mb-14 flex justify-center items-center' borderRadius={8} width={'300px'} height={40} />
                        </div>
                    ) : (
                        <div data-aos="zoom-in" className='flex mb-10 justify-center gap-3 items-center text-center'>
                            <h1 className='text-[40px] font-semibold'>Bizning</h1>
                            <h1 className='text-[40px] text-[#025BC1] font-semibold'>Jamoa</h1>
                        </div>
                    )
                }
                {
                    isloading ? (
                        <div className='grid grid-cols-2 gap-10'>
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                            <Skeleton className='' borderRadius={8} width={'550px'} height={235} />
                        </div>
                    ) : (
                        <div className='grid grid-cols-2 gap-10 max-ms:grid-cols-1'>
                            <div data-aos="fade-right" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full grayscale group-hover:grayscale-0 object-cover rounded-lg' src="/zafaraka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Zafar Uralov</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Iqtidor IT Akademiyasi direktori — o‘z oldiga texnologiyalar orqali jamiyatni rivojlantirish, yoshlarga ilhom berish va ularni global raqobatga tayyorlashni maqsad qilgan vizioner shaxsdir.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-left" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/abdufattoxaka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Abdufattox Jurayev</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Iqtidor IT Akademiyasi SMM o‘qituvchisi — raqamli marketing, ijtimoiy tarmoqlar strategiyasi va brend rivojlantirish bo‘yicha amaliy bilimlarga ega tajribali mutaxassis</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-right" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/javohiraka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Javohir yusupov</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Iqtidor IT Akademiyasi Front-end o‘qituvchisi — HTML, CSS, JavaScript va zamonaviy texnologiyalar asosida web-dasturlashni o‘rgatuvchi tajribali va amaliyotga yo‘naltirilgan mutaxassis.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-left" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/bekmuhammadaka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Bekmuhammad Mamadiyev</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Iqtidor IT Akademiyasi Backend o‘qituvchisi — Node.js, Python, PHP va boshqa texnologiyalar asosida server, ma’lumotlar bazasi hamda API yaratishni chuqur o‘rgatuvchi, o‘quvchilarni zamonaviy va kuchli dasturchilarga aylantiruvchi tajribali mutaxassis.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-right" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full h-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/asliddinaka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Asliddin Usmonov</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Iqtidor IT Akademiyasi mobilograf o‘qituvchisi — smartfon orqali professional video va foto kontent yaratish bo‘yicha tajribali mutaxassis, kreativ yondashuv va amaliy darslar orqali o‘quvchilarni media olamiga tayyorlaydi.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-left" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/hilolaopa.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Hilola Shoimova</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium max-xc:w-full'>Iqtidor IT Akademiyasi offise menejeri — tashkiliy jarayonlarni samarali boshqaruvchi, o‘quvchilar va ustozlar o‘rtasida muvofiqlikni ta’minlovchi, tartib, intizom va xizmat sifatiga mas’ul bo‘lgan iqtidorli va mas’uliyatli xodima.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-right" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full h-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/shamsiddinaka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Shamsiddin Ro'ziboyev</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Shamsiddin Ro'ziboyev — Iqtidor IT Akademiyasining Front-end yo‘nalishini muvaffaqiyatli tamomlagan, HTML, CSS, JavaScript, React, Tailwind CSS va Next.js texnologiyalari asosida zamonaviy va responsiv veb-interfeyslar yaratish bo‘yicha mustahkam bilim va real loyihaviy tajribaga ega yosh dasturchi.</p>
                                    </span>
                                </div>
                            </div>
                            <div data-aos="fade-left" className='group max-xc:flex max-xc:items-center max-xc:p-5 max-xc:text-center max-xc:justify-center rounded-lg border border-gray-300 cursor-pointer'>
                                <div className='flex gap-4 max-xc:flex-col max-xc:items-center'>
                                    <div className='relative w-[200px] max-xc:flex max-xc:justify-center transition-all duration-300 -translate-y-3 -translate-x-3 group-hover:translate-x-0 group-hover:translate-y-0 max-xc:translate-x-0 max-xc:translate-y-0'>
                                        <img className='w-full h-full grayscale transition-all duration-300 group-hover:grayscale-0 object-cover rounded-lg' src="/shamsiddinaka.jpg" alt="" />
                                    </div>
                                    <span className='py-10 max-xc:py-5'>
                                        <h1 className='mb-3 text-[20px] font-medium'>Fazliddin Nizomiddinov</h1>
                                        <p className='line-clamp-5 w-[360px] text-[15px] font-medium  max-xc:w-full'>Fazliddin Nizomiddinov — Iqtidor IT Akademiyasining Front-end yo‘nalishi bitiruvchi o‘quvchisi bo‘lib, HTML, CSS, JavaScript, React, Tailwind CSS va Next.js texnologiyalari bo‘yicha mustahkam bilimga ega va zamonaviy</p>
                                    </span>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
            {
                isloading ? (
                    <div className='flex justify-center items-center mb-10'>
                        <Skeleton className='' borderRadius={8} width={'250px'} height={40} />
                    </div>
                ) : (
                    <div data-aos="fade-right" className='mb-10'>
                        <h1 className='text-[35px] font-semibold text-center'>Hamkorlarimiz</h1>
                    </div>
                )
            }
            <div className='mb-14'>
                {
                    isloading ? (
                        <Skeleton className='mb-5' borderRadius={8} width={'100%'} height={120} />
                    ) : (
                        <Marquee pauseOnHover={true} gradient={true} speed={50} gradientColor='white' gradientWidth={'120px'} className="flex mb-5 !gap-10 overflow-hidden">
                            <div className='flex gap-10'>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://iqtidoracademy.uz/">
                                        <img className='py-5 px-12 object-cover' src="/iqtidor.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://uic.group/">
                                        <img className='py-5 px-12 object-cover' src="/uic.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://asakabank.uz/ru">
                                        <img className='py-5 px-12 object-cover' src="/asaka.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://it-park.uz/">
                                        <img className='py-5 px-12 object-cover' src="/itpark.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500   justify-center items-center text-center rounded-lg'>
                                    <a href="https://imkon.uz/">
                                        <img className='py-8 px-12 object-cover' src="/imkon.svg" alt="" />
                                    </a>
                                </div>
                            </div>
                        </Marquee>
                    )
                }
                {
                    isloading ? (
                        <Skeleton className='mb-5' borderRadius={8} width={'100%'} height={120} />
                    ) : (
                        <Marquee direction="right" pauseOnHover={true} gradient={true} speed={50} gradientColor='white' gradientWidth={'120px'} className="flex !gap-10 overflow-hidden">
                            <div className='flex gap-10'>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://iqtidoracademy.uz/">
                                        <img className='py-5 px-12 object-cover' src="/iqtidor.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://uic.group/">
                                        <img className='py-5 px-12 object-cover' src="/uic.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://asakabank.uz/ru">
                                        <img className='py-5 px-12 object-cover' src="/asaka.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500 flex justify-center items-center text-center rounded-lg'>
                                    <a href="https://it-park.uz/">
                                        <img className='py-5 px-12 object-cover' src="/itpark.svg" alt="" />
                                    </a>
                                </div>
                                <div className='border cursor-pointer w-full h-28 border-gray-500   justify-center items-center text-center rounded-lg'>
                                    <a href="https://imkon.uz/">
                                        <img className='py-8 px-12 object-cover' src="/imkon.svg" alt="" />
                                    </a>
                                </div>
                            </div>
                        </Marquee>
                    )
                }
            </div>
            {
                isloading ? (
                    <Skeleton width={'100%'} height={500} borderRadius={8} />
                ) : (
                    <Companit />
                )
            }
        </div>
    )
}
