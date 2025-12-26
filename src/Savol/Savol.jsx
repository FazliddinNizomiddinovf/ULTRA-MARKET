import React, { useEffect, useState } from 'react';
import Companit from '../Companit/Companit.jsx';
import AOS from "aos";
import "aos/dist/aos.css";
import Skeleton from 'react-loading-skeleton';
import { useTranslation } from 'react-i18next';

export default function Savol({ isloading }) {
    // har bir savol uchun ochiq holat
    const [openIndex, setOpenIndex] = useState(null);
    const { t } = useTranslation();

    const toggleOpen = (index) => {
        // agar shu savol ochiq bo'lsa yopadi, aks holda ochadi
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);

    const savollar = [
        { title: `${t("busaythaqiqiymi")}`, text: `${t("yuqbusaytfaqattest")}` },
        { title: `${t("saytdagimahsulotlarqayerdanolinadi")}`, text: `${t("bufrontendinternet")}` },
        { title: `${t("negaushbusaytochilgan")}`, text: `${t("bufrontendloyihasi")}` },
        { title: `${t("buyurtmabersamengamahsulotkeladimi")}`, text: `${t("yuqbuyurtmalarhaqiqat")}` },
        { title: `${t("saytningbackendqismiishlayoptimi")}`, text: `${t("hozirgiversiyada")}` },
        { title: `${t("negabusaytnomi")}`, text: `${t("marketnomitasodifiy")}` },
        { title: `${t("mahsulotlarniyoqtirish")}`, text: `${t("yoqtirishmahsulotlat")}` },
        { title: `${t("busaytnikimyaratgan")}`, text: `${t("ushbusaytfazliddin")}` },
        { title: `${t("saytqaysikompaniyaorqliyaratilgan")}`, text: `${t("ushbuyolihaporfolidagi")}` },
        { title: `${t("busaytkelajakdahaqiqiyonlayn")}`, text: `${t("ehtimolhozirchloyiatest")}` },
    ];

    return (
        <div className='py-10 px-10 overflow-hidden max-lx:py-20 max-mmd:py-28 max-mmd:px-0'>
            {isloading ? (
                <Skeleton className='mb-5' width={'100%'} height={400} borderRadius={8} />
            ) : (
                <div className='mb-5 savol rounded-xl z-10 overflow-hidden'>
                    <div className='py-5 px-5'>
                        <img data-aos="fade-right" className='w-[300px] mb-7 max-mmd:w-[200px]' src="/logoma.png" alt="" />
                        <h1 data-aos="fade-right" className='text-white text-4xl mb-7 w-[500px] font-semibold max-mmd:text-2xl max-mmd:w-full'>{t("savollarkupmi")}</h1>
                        <p data-aos="fade-right" className='text-white w-[700px] max-xl:w-full'>{t("dukonnidaxaridqilayotganda")}</p>
                    </div>
                </div>
            )}

            {/* Title */}
            {isloading ? (
                <div className='text-center mb-10 flex justify-center items-center'>
                    <Skeleton width={530} height={30} borderRadius={8} />
                </div>
            ) : (
                <div className='text-center mb-10' data-aos="fade-right">
                    <h1 className='text-2xl font-semibold dark:text-white'>{t("hammamarketbuyichaberiladigansavollar")}</h1>
                </div>
            )}

            {isloading ? (
                <div className='grid grid-cols-2 gap-5 items-center max-xxs:grid-cols-1'>
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="w-full max-w-[570px] max-lx:max-w-full">
                            <Skeleton height={50} borderRadius={8} />
                        </div>))}
                </div>
            ) : (
                <div className='grid grid-cols-2 gap-5 items-start max-lx:grid-cols-1'>
                    {savollar.map((item, index) => (
                        <div key={index} onClick={() => toggleOpen(index)} data-aos={index % 2 === 0 ? "fade-right" : "fade-left"} className='rounded-lg border border-gray-400 group transition-all duration-300 cursor-pointer p-3'>
                            <h1 className='font-semibold group-hover:underline dark:text-white'>{item.title}</h1>
                            {openIndex === index && (
                                <p className="mt-2 text-gray-700 whitespace-pre-line dark:text-gray-400">{item.text}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Footer */}
            <div className='mt-10'>
                {isloading ? (
                    <Skeleton width={'100%'} height={500} borderRadius={8} />
                ) : (
                    <Companit />
                )}
            </div>
        </div>
    );
}
