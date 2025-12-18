import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Skeleton from 'react-loading-skeleton';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify'

export default function Mahsulotuyaratish({ isloading }) {
    const { t } = useTranslation();
    const [yarat, setyarat] = useState({
        title: "",
        price: "",
        category: "",
        oyprice: "",
        img: ""
    })
    const [drafts, setDrafts] = useState(() => {
        return JSON.parse(localStorage.getItem("draftProducts")) || [];
    });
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
    const handleChange = (e) => {
        setyarat({ ...yarat, [e.target.name]: e.target.value });
    };
    const handlesubbit = () => {
        if (!yarat.title || !yarat.price || !yarat.img) {
            toast.error("Hamma maydonlarni to‘ldiring");
            return;
        }
        const newProduct = {
            ...yarat,
            id: Date.now(),
        };
        const newDrafts = [...drafts, newProduct];
        setDrafts(newDrafts);
        localStorage.setItem("draftProducts", JSON.stringify(newDrafts));
        toast.success("Mahsulot yaratildi");
        setyarat({
            title: "",
            price: "",
            category: "",
            oyprice: "",
            img: "",
        });
    };
    const sotuvgaChiqarish = (item) => {
        const products = JSON.parse(localStorage.getItem("products")) || [];
        localStorage.setItem("products", JSON.stringify([...products, item]));

        const newDrafts = drafts.filter((d) => d.id !== item.id);
        setDrafts(newDrafts);
        localStorage.setItem("draftProducts", JSON.stringify(newDrafts));

        toast.success("Mahsulot sotuvga chiqarildi");
    };
    const ochirish = (id) => {
        const newDrafts = drafts.filter((item) => item.id !== id);
        setDrafts(newDrafts);
        localStorage.setItem("draftProducts", JSON.stringify(newDrafts));

        toast.info("Mahsulot o‘chirildi");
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
    return (
        <div className='py-10 px-10 max-lx:py-24 max-mmd:py-32 max-mmd:px-0'>
            <div className='flax justify-center mb-10 items-center'>
                {
                    isloading ? (
                        <div className='flex justify-center mb-10 items-center'>
                            <Skeleton width="450px" height="400px" borderRadius={8} />
                        </div>
                    ) : (
                        <div className='max-w-md mx-auto p-5 border rounded-lg bg-white dark:bg-[#1E293B] dark:border-[#31303D]'>
                            <h1 className="text-2xl font-bold mb-4 text-center dark:text-white">{t("mahsulotyaratish")}</h1>
                            <div className="flex flex-col gap-3">
                                <input name="title" value={yarat.title}  onChange={handleChange} className="border p-2 dark:outline-none rounded" type="text" placeholder={t("mahsulotno")} />
                                <input name="price" value={yarat.price}  onChange={handleChange} className="border p-2 dark:outline-none rounded" type="text" placeholder={t("narxisum")} />
                                <input name="oyprice" value={yarat.oyprice}  onChange={handleChange} className="border p-2 dark:outline-none rounded" type="text" placeholder={t("oyliknarxi")} />
                                <input name="img" value={yarat.img}  onChange={handleChange} className="border p-2 dark:outline-none rounded" type="text" placeholder={t("rasmurl")} />
                                <input name="category" value={yarat.category}  onChange={handleChange} className="border dark:outline-none p-2 rounded" type="text" placeholder={t("kategoryia")} />
                                <button onClick={handlesubbit} className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">{t("mahsulotyaratish")}</button>
                            </div>
                        </div>
                    )
                }
            </div>
            <div>
                {
                    isloading ? (
                        <div>
                            <Skeleton width="285px" height="33px" className="mb-5" borderRadius={8} />
                            <Skeleton width="230px" height="25px" className="mb-5" borderRadius={8} />
                        </div>
                    ) : (
                        <div>
                            {drafts.length === 0 ? (
                                ""
                            ) : (
                                <h1 className='text-2xl mb-3 font-bold dark:text-white'>{t("sizyaratganmahsulotlar")}</h1>
                            )}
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
                            drafts.map((item) => (
                                <div key={item.id} className='w-[270px] max-xmm:w-[240px] dark:border-[#31303D] max-xl:w-[270px] max-lx:w-[280px] max-mmd:w-[225px] max-ms:w-[290px] max-xss:w-[290px] max-xss:mb-5 !cursor-pointer rounded-xl inline-block overflow-hidden border transition-all duration-500 border-gray-300 hover:-translate-y-1 hover:shadow-lg relative group'>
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
                                        <h1 className='font-medium dark:text-white cursor-pointer text-[13px] mb-1 line-clamp-2'>{item.title}</h1>
                                        <p className='mb-2 text-[15px] text-[#2663EB]'>{item.price} so'm</p>
                                        <div className='bg-[#ffff00] w-max rounded-lg mb-4'>
                                            <p className='px-1 text-[12px]'>{item.oyprice} so'm/oyiga</p>
                                        </div>
                                        <button onClick={() => sotuvgaChiqarish(item)} className='flex w-full justify-center py-3 mb-2 text-white text-lg font-semibold gap-2 bg-green-500 rounded-lg items-center'>
                                            <svg className='w-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 282.9 440.5 289.9 440C296.9 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z" /></svg>
                                            {t("sotuvgaquyish")}
                                        </button>
                                        <button onClick={() => ochirish(item.id)} className='flex w-full justify-center py-3 text-white text-lg font-semibold bg-red-500 rounded-lg gap-2 items-center'>
                                            <svg className='w-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                                            {t("ochirish")}
                                        </button>
                                    </div>
                                </div>
                            ))
                        )
                    }
                </div>
            </div>
        </div>
    )
}
