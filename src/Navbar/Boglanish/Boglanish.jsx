import React, { useEffect } from 'react'
import Skeleton from 'react-loading-skeleton'
import Companit from '../../Companit/Companit'
import AOS from "aos";
import { useTranslation } from 'react-i18next';

export default function Boglanish({ isloading }) {
    const { t } = useTranslation();

    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);

    return (
        <div className='py-10 px-10 max-lx:py-20 max-mmd:py-28 max-mmd:px-0 duration-300'>

            {isloading ? (
                <Skeleton className=' !absolute !left-0 w-full h-[500px] max-mmd:h-[400px] max-ms:h-[300px]' borderRadius={0} />
            ) : (
                <div className="w-full flex justify-center gap-3 items-center text-center absolute left-0 h-[500px] max-mmd:h-[400px] max-ms:h-[300px] bg-gradient-to-b from-slate-900 to-slate-600 dark:from-[#051026] dark:to-[#010713] duration-300">
                    <h1 data-aos="zoom-in" className='text-[70px] font-bold text-white max-mmd:text-[40px] max-xxs:text-[30px]'>{t("bizbilan")}</h1>
                    <h1 data-aos="zoom-in" className='text-[70px] text-[#025BC1] font-bold max-mmd:text-[40px] max-xxs:text-[30px]'>{t("bog'lanish")}</h1>
                </div>
            )}

            <div className='mt-[550px] max-mmd:mt-[330px]'>

                {isloading ? (
                    <div className="flex flex-col items-center text-center gap-3">
                        <div className="w-[700px] max-mmd:w-[90%] max-xxs:w-full">
                            <Skeleton height={40} borderRadius={8} />
                        </div>
                        <div className="w-[700px] max-mmd:w-[90%] max-xxs:w-full">
                            <Skeleton height={40} borderRadius={8} />
                        </div>
                        <div className="w-[400px] max-mmd:w-[70%] max-xxs:w-[90%] mb-10">
                            <Skeleton height={40} borderRadius={8} />
                        </div>
                    </div>
                ) : (
                    <div className='text-center'>
                        <h1 data-aos="zoom-in" className='text-[34px] mb-3 text-center font-bold max-mmd:text-[25px] max-xxs:text-[20px] dark:text-white duration-300'>
                            {t("hardoimsizbilan")}
                        </h1>
                        <div className="flex justify-center">
                            <p data-aos="zoom-in" className="text-[20px] mb-10 w-[850px] text-center text-gray-500 max-mmd:w-full dark:text-gray-300 duration-300">
                                {t("agarsizdasavolbo'lsa")}
                            </p>
                        </div>
                    </div>
                )}

                {isloading ? (
                    <Skeleton width={'100%'} height={500} borderRadius={8} />
                ) : (
                    <Companit />
                )}

            </div>
        </div>
    );
}
