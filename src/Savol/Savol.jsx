import React, { useEffect, useState } from 'react';
import Companit from '../Companit/Companit.jsx';
import AOS from "aos";
import "aos/dist/aos.css";
import Skeleton from 'react-loading-skeleton';

export default function Savol({ isloading }) {
    // har bir savol uchun ochiq holat
    const [openIndex, setOpenIndex] = useState(null);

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
        { title: "Bu sayt haqiqiy mahsulotlarni sotadimi?", text: "Yo‘q, bu sayt faqat test maqsadida yaratilgan va haqiqiy mahsulotlar sotilmaydi." },
        { title: "Saytdagi mahsulotlar qayerdan olinadi?", text: "Ma’lumotlar internetdagi manbalardan olingan yoki test ma’lumotlar asosida kiritilgan. Hech qanday mahsulot aslida mavjud emas." },
        { title: "Nega ushbu sayt ochilgan?", text: "Bu frontend o‘quv loyihasi sifatida ishlab chiqilgan bo‘lib, unda UI, mahsulot kartalari, savat funksiyasi, responsive dizayn va routing sinovdan o‘tkazilgan." },
        { title: "Buyurtma bersam, menga mahsulot keladimi?", text: "Yo‘q, buyurtmalar haqiqatda bajarilmaydi. Bu faqat funksional ko‘rinish uchun." },
        { title: "Saytning backend qismi ishlayaptimi?", text: "Hozirgi versiyada sayt faqat frontend bilan ishlaydi. Backend ulansa, buyurtma va foydalanuvchi funksiyalari ishlashi mumkin." },
        { title: 'Nega bu saytga "Ultra Market" deb nom qo‘yilgan?', text: "“Ultra Market” nomi tasodifiy tanlangan va zamonaviy onlayn do‘kon kontseptsiyasini ifodalaydi." },
        { title: "Mahsulotlarni “yoqtirish”, “savatga qo‘shish”, “filtrlash” funksiyalari nima qiladi?", text: "“Yoqtirish” — mahsulot yurakcha bilan belgilanishini ta’minlaydi.\n“Savatga qo‘shish” — vaqtincha mahsulotni sahifada saqlaydi.\n“Filter” — sahifadagi mahsulotlarni ko‘rish qulayligini oshiradi." },
        { title: "Bu saytni kim yaratgan?", text: "Ushbu sayt Nizomiddinov Fazliddin tomonidan ishlab chiqilgan test va o‘quv loyihasidir." },
        { title: "Sayt qaysi Kompaniya orqali yaratilgan?", text: "Ushbu loyiha portfoliodagi o‘quv va test ishlari uchun ishlab chiqilgan." },
        { title: "Bu sayt kelajakda haqiqiy onlayn do‘konga aylantiriladimi?", text: "Ehtimol. Hozircha loyiha test maqsadida ishlaydi. Agar backend va real to‘lov tizimi qo‘shilsa, real do‘kon sifatida ishlashi mumkin." },
    ];

    return (
        <div className='py-10 px-10 overflow-hidden max-lx:py-20 max-mmd:py-28 max-mmd:px-0'>
            {isloading ? (
                <Skeleton className='mb-5' width={'100%'} height={400} borderRadius={8} />
            ) : (
                <div className='mb-5 savol rounded-xl z-10 overflow-hidden'>
                    <div className='py-5 px-5'>
                        <img data-aos="fade-right" className='w-[300px] mb-7 max-mmd:w-[200px]' src="/logoma.png" alt="" />
                        <h1 data-aos="fade-right" className='text-white text-4xl mb-7 w-[500px] font-semibold max-mmd:text-2xl max-mmd:w-full'>Ultra Market — Savollar ko‘pmi? Javoblar shu sahifada!</h1>
                        <p data-aos="fade-right" className='text-white w-[700px] max-xl:w-full'>Ultra Market do‘konida xarid qilayotganingizda sizga kerak bo‘lishi mumkin bo‘lgan eng muhim ma'lumotlarni bir joyga to‘pladik. Mahsulotlarimiz, yetkazib berish tartibi, qaytarish siyosati va boshqa savollar bo‘yicha tez-tez so‘raladigan javoblarni bu yerda topishingiz mumkin.</p>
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
                    <h1 className='text-2xl font-semibold'>Hamma market bo‘yicha beriladigan savollar</h1>
                </div>
            )}

            {/* Savollar */}
            {isloading ? (
                <div className='grid grid-cols-2 gap-5 items-center'>
                    {[...Array(10)].map((_, i) => (
                        <Skeleton key={i} width={570} height={50} borderRadius={8} />
                    ))}
                </div>
            ) : (
                <div className='grid grid-cols-2 gap-5 items-start max-lx:grid-cols-1'>
                    {savollar.map((item, index) => (
                        <div key={index} onClick={() => toggleOpen(index)} data-aos={index % 2 === 0 ? "fade-right" : "fade-left"} className='rounded-lg border border-gray-400 group transition-all duration-300 cursor-pointer p-3'>
                            <h1 className='font-semibold group-hover:underline'>{item.title}</h1>
                            {openIndex === index && (
                                <p className="mt-2 text-gray-700 whitespace-pre-line">{item.text}</p>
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
