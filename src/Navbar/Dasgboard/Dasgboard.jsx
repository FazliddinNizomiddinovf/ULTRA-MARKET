import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css"
import { useTranslation } from 'react-i18next';
import Skeleton from 'react-loading-skeleton';
export default function Dasgboard({ isloading }) {
    const { t } = useTranslation();
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);
    return (
        <div className=' w-full h-full px-10 max-mmd:py-20 max-mmd:px-0'>
            <div className='flex justify-between gap-5 max-mmd:block'>
                <div className='py-10'>
                    {
                        isloading ? (
                            <Skeleton width="125px" height="30px" borderRadius="5px" className='mb-5' />
                        ) : (
                            <div className='px-3 mb-5'>
                                <h1 className='text-xl font-bold text-[#015AC1]'>Ultra Market</h1>
                            </div>
                        )
                    }
                    {
                        isloading ? (
                            <div className='max-mmd:flex max-mmd:w-full max-mmd:gap-3 items-center max-mmd:overflow-x-scroll justify-between'>
                                <Skeleton width="130px" height="35px" borderRadius="5px" className='mb-3' />
                                <Skeleton width="160px" height="35px" borderRadius="5px" className='mb-3' />
                                <Skeleton width="120px" height="35px" borderRadius="5px" className='mb-3' />
                                <Skeleton width="130px" height="35px" borderRadius="5px" className='mb-3' />
                                <Skeleton width="125px" height="35px" borderRadius="5px" />
                            </div>
                        ) : (
                            <div className='max-mmd:flex max-mmd:w-full max-mmd:gap-3 items-center max-mmd:overflow-x-scroll justify-between'>
                                <div className='flex gap-2 mb-3 cursor-pointer py-2 rounded-lg px-3 transition-all duration-300 hover:scale-105 hover:bg-[#DCE8FE]'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 fill-[#015AC1]' viewBox="0 0 640 640"><path d="M64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320zM384 416C384 389.1 367.5 366.1 344 356.7L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184L296 356.7C272.5 366.2 256 389.2 256 416C256 451.3 284.7 480 320 480C355.3 480 384 451.3 384 416zM208 240C225.7 240 240 225.7 240 208C240 190.3 225.7 176 208 176C190.3 176 176 190.3 176 208C176 225.7 190.3 240 208 240zM192 320C192 302.3 177.7 288 160 288C142.3 288 128 302.3 128 320C128 337.7 142.3 352 160 352C177.7 352 192 337.7 192 320zM480 352C497.7 352 512 337.7 512 320C512 302.3 497.7 288 480 288C462.3 288 448 302.3 448 320C448 337.7 462.3 352 480 352zM464 208C464 190.3 449.7 176 432 176C414.3 176 400 190.3 400 208C400 225.7 414.3 240 432 240C449.7 240 464 225.7 464 208z" /></svg>
                                    <p className='text-base font-medium text-[#101827]'>{t("dashboard")}</p>
                                </div>
                                <div className='flex gap-2 mb-3 cursor-pointer hover:scale-105 group py-2 rounded-lg px-3 transition-all duration-300 hover:bg-[#DCE8FE]'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 fill-[#015AC1]' viewBox="0 0 640 640"><path d="M280 88C280 57.1 254.9 32 224 32C193.1 32 168 57.1 168 88C168 118.9 193.1 144 224 144C254.9 144 280 118.9 280 88zM304 300.7L341 350.6C353.8 333.1 369.5 317.9 387.3 305.6L331.1 229.9C306 196 266.3 176 224 176C181.7 176 142 196 116.8 229.9L46.3 324.9C35.8 339.1 38.7 359.1 52.9 369.7C67.1 380.3 87.1 377.3 97.7 363.1L144 300.7L144 576C144 593.7 158.3 608 176 608C193.7 608 208 593.7 208 576L208 416C208 407.2 215.2 400 224 400C232.8 400 240 407.2 240 416L240 576C240 593.7 254.3 608 272 608C289.7 608 304 593.7 304 576L304 300.7zM640 464C640 384.5 575.5 320 496 320C416.5 320 352 384.5 352 464C352 543.5 416.5 608 496 608C575.5 608 640 543.5 640 464zM553.4 403.1C560.5 408.3 562.1 418.3 556.9 425.4L492.9 513.4C490.1 517.2 485.9 519.6 481.2 519.9C476.5 520.2 471.9 518.6 468.6 515.3L428.6 475.3C422.4 469.1 422.4 458.9 428.6 452.7C434.8 446.5 445 446.5 451.2 452.7L478 479.5L531 406.6C536.2 399.5 546.2 397.9 553.4 403.1z" /></svg>
                                    <p className='text-base font-medium text-[#101827]'>{t("foydalanuchilar")}</p>
                                </div>
                                <div className='flex gap-2 mb-3 py-2 rounded-lg px-3 hover:scale-105 cursor-pointer hover:bg-[#DCE8FE] transition-all duration-300 group'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 fill-[#015AC1]' viewBox="0 0 640 640"><path d="M320 64C326.6 64 332.9 66.7 337.4 71.5L481.4 223.5L481.9 224L560 224C577.7 224 592 238.3 592 256C592 270.5 582.4 282.7 569.2 286.7L523.1 493.9C516.6 523.2 490.6 544 460.6 544L179.3 544C149.3 544 123.3 523.2 116.8 493.9L70.8 286.7C57.6 282.8 48 270.5 48 256C48 238.3 62.3 224 80 224L158.1 224L158.6 223.5L302.6 71.5C307.1 66.7 313.4 64 320 64zM320 122.9L224.2 224L415.8 224L320 122.9zM240 328C240 314.7 229.3 304 216 304C202.7 304 192 314.7 192 328L192 440C192 453.3 202.7 464 216 464C229.3 464 240 453.3 240 440L240 328zM320 304C306.7 304 296 314.7 296 328L296 440C296 453.3 306.7 464 320 464C333.3 464 344 453.3 344 440L344 328C344 314.7 333.3 304 320 304zM448 328C448 314.7 437.3 304 424 304C410.7 304 400 314.7 400 328L400 440C400 453.3 410.7 464 424 464C437.3 464 448 453.3 448 440L448 328z" /></svg>
                                    <p className='text-base font-medium text-[#101827]'>{t("mahsulotlar")}</p>
                                </div>
                                <div className='flex gap-2 mb-3 py-2 rounded-lg px-3 hover:scale-105 cursor-pointer transition-all duration-500 hover:bg-[#DCE8FE] group'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 fill-[#015AC1]' viewBox="0 0 640 640"><path d="M256 312C322.3 312 376 258.3 376 192C376 125.7 322.3 72 256 72C189.7 72 136 125.7 136 192C136 258.3 189.7 312 256 312zM226.3 368C127.8 368 48 447.8 48 546.3C48 562.7 61.3 576 77.7 576L329.2 576C293 533.4 272 478.5 272 420.4L272 389.3C272 382 273 374.8 274.9 368L226.3 368zM477.3 552.5L464 558.8L464 370.7L560 402.7L560 422.3C560 478.1 527.8 528.8 477.3 552.6zM453.9 323.5L341.9 360.8C328.8 365.2 320 377.4 320 391.2L320 422.3C320 496.7 363 564.4 430.2 596L448.7 604.7C453.5 606.9 458.7 608.1 463.9 608.1C469.1 608.1 474.4 606.9 479.1 604.7L497.6 596C565 564.3 608 496.6 608 422.2L608 391.1C608 377.3 599.2 365.1 586.1 360.7L474.1 323.4C467.5 321.2 460.4 321.2 453.9 323.4z" /></svg>
                                    <p className='text-base font-medium text-[#101827]'>{t("xavfsizlik")}</p>
                                </div>
                                <div className='flex gap-2 mb-3 py-2 rounded-lg px-3 hover:scale-105 cursor-pointer transition-all duration-500 hover:bg-[#DCE8FE] group'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 fill-[#015AC1]' viewBox="0 0 640 640"><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z" /></svg>
                                    <p className='text-base font-medium text-[#101827]'>{t("sozlamalar")}</p>
                                </div>
                            </div>
                        )
                    }
                </div >
                {
                    isloading ? (
                        <Skeleton width="100%" height="500px" borderRadius="0px" />
                    ) : (
                        <div className='w-full py-10 px-4 bg-[#F3F4F6]'>
                            <h1 className='text-3xl mb-5 font-semibold text-[#015AC1]'>{t("dashboard")}</h1>
                            <div className='grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-md:grid-cols-1'>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("foydalanuchilar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>2,500</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("mahsulotlar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>580</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("yetkazibberish")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>{t("2soatdayetkazibberish")}</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("buguntashriflar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>2,875</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("jamibuyurtmalar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>1,580</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("sotilganmahsulotlaroylik")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>3,234</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("ruyhatdanutganfoydalanuvchilar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>3,500</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("mashhurmahsulotlar")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>{t("appleiphone17promax")}</h1>
                                </div>
                                <div data-aos="flip-up" className='py-3 px-3 w-full rounded-xl mb-3 transition-all duration-300 bg-white shadow-md hover:shadow-lg'>
                                    <h1 className='text-base font-semibold text-gray-700 mb-1'>{t("oylikdaramoq")}</h1>
                                    <h1 className='text-lg font-bold text-[#025BC1]'>145,000,000</h1>
                                </div>
                            </div>
                            <div className='w-[100%] overflow-hidden'>
                                <svg className='' role="application" tabindex="0" class="recharts-surface" width="w-full" height="250" viewBox="0 0 1352 250"><title></title><desc></desc><defs><clipPath id="recharts287-clip"><rect x="65" y="5" height="210" width="1282"></rect></clipPath></defs><g class="recharts-cartesian-grid"><g class="recharts-cartesian-grid-horizontal"><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="215" x2="1347" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="162.5" x2="1347" y2="162.5"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="110" x2="1347" y2="110"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="57.5" x2="1347" y2="57.5"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="5" x2="1347" y2="5"></line></g><g class="recharts-cartesian-grid-vertical"><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="171.83333333333331" y1="5" x2="171.83333333333331" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="385.49999999999994" y1="5" x2="385.49999999999994" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="599.1666666666666" y1="5" x2="599.1666666666666" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="812.8333333333334" y1="5" x2="812.8333333333334" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="1026.5" y1="5" x2="1026.5" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="1240.1666666666665" y1="5" x2="1240.1666666666665" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="65" y1="5" x2="65" y2="215"></line><line stroke-dasharray="3 3" stroke="#ccc" fill="none" x="65" y="5" width="1282" height="210" x1="1347" y1="5" x2="1347" y2="215"></line></g></g><g class="recharts-layer recharts-cartesian-axis recharts-xAxis xAxis"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-line" fill="none" x1="65" y1="215" x2="1347" y2="215"></line><g class="recharts-cartesian-axis-ticks"><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="171.83333333333331" y1="221" x2="171.83333333333331" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="171.83333333333331" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="171.83333333333331" dy="0.71em">Yan</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="385.49999999999994" y1="221" x2="385.49999999999994" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="385.49999999999994" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="385.49999999999994" dy="0.71em">Fev</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="599.1666666666666" y1="221" x2="599.1666666666666" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="599.1666666666666" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="599.1666666666666" dy="0.71em">Mar</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="812.8333333333334" y1="221" x2="812.8333333333334" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="812.8333333333334" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="812.8333333333334" dy="0.71em">Apr</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="1026.5" y1="221" x2="1026.5" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="1026.5" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="1026.5" dy="0.71em">May</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" height="30" orientation="bottom" x="65" y="215" width="1282" class="recharts-cartesian-axis-tick-line" fill="none" x1="1240.1666666666665" y1="221" x2="1240.1666666666665" y2="215"></line><text stroke="none" height="30" orientation="bottom" width="1282" x="1240.1666666666665" y="223" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="middle" fill="#8884d8"><tspan x="1240.1666666666665" dy="0.71em">Iyun</tspan></text></g></g></g><g class="recharts-layer recharts-cartesian-axis recharts-yAxis yAxis"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-line" fill="none" x1="65" y1="5" x2="65" y2="215"></line><g class="recharts-cartesian-axis-ticks"><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-tick-line" fill="none" x1="59" y1="215" x2="65" y2="215"></line><text stroke="none" orientation="left" width="60" height="210" x="57" y="215" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="#8884d8"><tspan x="57" dy="0.355em">0</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-tick-line" fill="none" x1="59" y1="162.5" x2="65" y2="162.5"></line><text stroke="none" orientation="left" width="60" height="210" x="57" y="162.5" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="#8884d8"><tspan x="57" dy="0.355em">40</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-tick-line" fill="none" x1="59" y1="110" x2="65" y2="110"></line><text stroke="none" orientation="left" width="60" height="210" x="57" y="110" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="#8884d8"><tspan x="57" dy="0.355em">80</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-tick-line" fill="none" x1="59" y1="57.5" x2="65" y2="57.5"></line><text stroke="none" orientation="left" width="60" height="210" x="57" y="57.5" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="#8884d8"><tspan x="57" dy="0.355em">120</tspan></text></g><g class="recharts-layer recharts-cartesian-axis-tick"><line stroke="#8884d8" orientation="left" width="60" x="5" y="5" height="210" class="recharts-cartesian-axis-tick-line" fill="none" x1="59" y1="5" x2="65" y2="5"></line><text stroke="none" orientation="left" width="60" height="210" x="57" y="12" class="recharts-text recharts-cartesian-axis-tick-value" text-anchor="end" fill="#8884d8"><tspan x="57" dy="0.355em">160</tspan></text></g></g></g><g class="recharts-layer recharts-bar"><g class="recharts-layer recharts-bar-rectangles"><g class="recharts-layer"><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="Yan" x="86.36666666666666" y="90.3125" width="170" height="124.6875" class="recharts-rectangle" d="M86.36666666666666,98.3125A 8,8,0,0,1,94.36666666666666,90.3125L 248.36666666666667,90.3125A 8,8,0,0,1,
        256.3666666666667,98.3125L 256.3666666666667,215L 86.36666666666666,215Z"></path></g><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="Fev" x="300.0333333333333" y="70.625" width="170" height="144.375" class="recharts-rectangle" d="M300.0333333333333,78.625A 8,8,0,0,1,308.0333333333333,70.625L 462.0333333333333,70.625A 8,8,0,0,1,
        470.0333333333333,78.625L 470.0333333333333,215L 300.0333333333333,215Z"></path></g><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="Mar" x="513.6999999999999" y="44.375" width="170" height="170.625" class="recharts-rectangle" d="M513.6999999999999,52.375A 8,8,0,0,1,521.6999999999999,44.375L 675.6999999999999,44.375A 8,8,0,0,1,
        683.6999999999999,52.375L 683.6999999999999,215L 513.6999999999999,215Z"></path></g><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="Apr" x="727.3666666666667" y="96.875" width="170" height="118.125" class="recharts-rectangle" d="M727.3666666666667,104.875A 8,8,0,0,1,735.3666666666667,96.875L 889.3666666666667,96.875A 8,8,0,0,1,
        897.3666666666667,104.875L 897.3666666666667,215L 727.3666666666667,215Z"></path></g><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="May" x="941.0333333333333" y="5" width="170" height="210" class="recharts-rectangle" d="M941.0333333333333,13A 8,8,0,0,1,949.0333333333333,5L 1103.0333333333333,5A 8,8,0,0,1,
        1111.0333333333333,13L 1111.0333333333333,215L 941.0333333333333,215Z"></path></g><g class="recharts-layer recharts-bar-rectangle"><path fill="#3b82f6" radius="8,8,0,0" name="Iyun" x="1154.6999999999998" y="24.6875" width="170" height="190.3125" class="recharts-rectangle" d="M1154.6999999999998,32.6875A 8,8,0,0,1,1162.6999999999998,24.6875L 1316.6999999999998,24.6875A 8,8,0,0,1,
        1324.6999999999998,32.6875L 1324.6999999999998,215L 1154.6999999999998,215Z"></path></g></g></g></g></svg>
                            </div>
                        </div>
                    )
                }
            </div >
        </div >
    )
}
