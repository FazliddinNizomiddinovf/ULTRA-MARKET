import { useEffect, useRef, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import ScrolTop from "../ScrolTop/ScrolTop";
import "react-loading-skeleton/dist/skeleton.css";
import Skeleton from "react-loading-skeleton";
import Data from '../Dates/DataJson'
import { Flag } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Navbar({ isloading }) {
    const { t, i18n } = useTranslation()
    const [isScrolled, setScrolled] = useState(false)
    const [modals, setmodals] = useState(false)
    const [modal, setmodal] = useState(false)
    const [main, setmain] = useState(false)
    const modalRef = useRef();
    useEffect(() => {
        function handleScrollTop() {
            if (window.scrollY > 300) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }
        window.addEventListener("scroll", handleScrollTop)
        return () => window.removeEventListener("scroll", handleScrollTop)
    }, [])
    const handleModal = () => {
        setmodals(true)
    }
    const handleModals = () => (
        setmodals(false)
    )
    const katalogRef = useRef(null);
    useEffect(() => {
        function handleClickOutside(event) {
            if (katalogRef.current && !katalogRef.current.contains(event.target)) {
                setmodal(false);
            }
        }

        if (modal) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [modal]);
    const [query, setquery] = useState("")
    const [filter, setfilter] = useState([])
    useEffect(() => {
        if (query.trim() === "") {
            setfilter([])
            return;
        }
        const result = Data.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))
        setfilter(result)
    }, [query, Data])
    const [darkMode, setDarkMode] = useState(() => {
        const savedMode = localStorage.getItem("darkMode");
        return savedMode === "true";
    });

    const toggleDarkMode = () => {
        setDarkMode((prev) => {
            localStorage.setItem("darkMode", !prev);
            return !prev;
        });
    };
    const [lang, setLang] = useState(localStorage.getItem("lang") || i18n.language);
    useEffect(() => {
        const saved = localStorage.getItem("lang");
        if (saved) {
            i18n.changeLanguage(saved);
        }
    }, []);
    const [dark, setDark] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved === "true";
    });
    useEffect(() => {
        if (dark) document.documentElement.classList.add("dark");
        else document.documentElement.classList.remove("dark");
        localStorage.setItem("darkMode", dark);
    }, [dark]);

    return (
        <>
            <ScrolTop />
            <div className={`fixed top-0 left-0 bg-white dark:bg-[#09081B] w-full z-50`}>
                <div>
                    {/* <div className="">
                    <div className=""> */}
                    {
                        isloading ? (
                            <div className="w-full">
                                <div className="container px-14 py-1 flex justify-between items-center max-mmd:px-4">
                                    {
                                        isloading ? (
                                            <Skeleton width="40px" height="25px" borderRadius="6px" />
                                        ) : (
                                            <div className="w-10 h-7 rounded-lg flex justify-center items-center cursor-pointer border bottom-2 border-gray-500">
                                                <svg className="py-1 px-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M576 112C576 100.9 570.3 90.6 560.8 84.8C551.3 79 539.6 78.4 529.7 83.4L413.5 141.5L234.1 81.6C226 78.9 217.3 79.5 209.7 83.3L81.7 147.3C70.8 152.8 64 163.9 64 176L64 528C64 539.1 69.7 549.4 79.2 555.2C88.7 561 100.4 561.6 110.3 556.6L226.4 498.5L399.7 556.3C395.4 549.9 391.2 543.2 387.1 536.4C376.1 518.1 365.2 497.1 357.1 474.6L255.9 440.9L255.9 156.4L383.9 199.1L383.9 298.4C414.9 262.6 460.9 240 511.9 240C534.5 240 556.1 244.4 575.9 252.5L576 112zM392 405.9C392 474.8 456.1 556.3 490.6 595.2C502.2 608.2 521.9 608.2 533.5 595.2C568 556.3 632.1 474.8 632.1 405.9C632.1 340.8 578.4 288 512.1 288C445.8 288 392 340.8 392 405.9z" /></svg>
                                            </div>
                                        )
                                    }
                                    <div>
                                        <ul className="flex gap-7 max-mml:hidden">
                                            {
                                                isloading ? (
                                                    <Skeleton width="85px" height="17px" borderRadius="3px" />
                                                ) : (
                                                    <Link to={'/'}><li className=" cursor-pointer">Bosh sahifa</li></Link>
                                                )
                                            }
                                            {
                                                isloading ? (
                                                    <Skeleton width="55px" height="17px" borderRadius="3px" />
                                                ) : (
                                                    <li className=" cursor-pointer">Do'kon</li>
                                                )
                                            }
                                            {
                                                isloading ? (
                                                    <Skeleton width="87px" height="17px" borderRadius="3px" />
                                                ) : (
                                                    <li className=" cursor-pointer">Savol-javob</li>
                                                )
                                            }
                                            {
                                                isloading ? (
                                                    <Skeleton width="102px" height="17px" borderRadius="3px" />
                                                ) : (
                                                    <li className=" cursor-pointer">Biz haqimizda</li>
                                                )
                                            }
                                            {
                                                isloading ? (
                                                    <Skeleton width="80px" height="17px" borderRadius="3px" />
                                                ) : (
                                                    <li className=" cursor-pointer">Bog'lanish</li>
                                                )
                                            }
                                        </ul>
                                    </div>
                                    <div className="flex gap-4 items-center">
                                        <div>
                                            {
                                                isloading ? (
                                                    <Skeleton width="122px" height="27px" borderRadius="8px" />
                                                ) : (
                                                    <div className="rounded-lg cursor-pointer border border-gray-400">
                                                        <div className="flex gap-3 px-2 py-1 items-center">
                                                            <span className="flex items-center gap-2 cursor-pointer">
                                                                <img className="uzb w-[15px] h-[15px] rounded-full" src='/uzbs.png' alt="" />
                                                                <p className="text-sm">Uz</p>
                                                            </span>
                                                            <p className="border h-5 border-gray-700"></p>
                                                            <span className={`flex gap-2 `}>
                                                                <img className="uzb w-[15px] rounded-full h-[15px]" src='/rus.webp' alt="" />
                                                                <p className="text-sm">Ru</p>
                                                            </span>
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        </div>

                                        {/* Darkmod pgs */}

                                        {
                                            isloading ? (
                                                <Skeleton width="27px" height="27px" borderRadius="5px" />
                                            ) : (
                                                <svg className="w-6 !cursor-pointer h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                                </svg>
                                            )
                                        }
                                        <div className="hidden max-llx:hidden max-md:flex">
                                            {
                                                isloading ? (
                                                    <Skeleton width="27px" height="27px" borderRadius="5px" />
                                                ) : (
                                                    <svg onClick={() => setmain(true)} stroke="currentColor" className="max-3 hidden max-llx:hidden max-md:flex" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                                                )
                                            }
                                        </div>
                                        {/* <svg className="w-8 h-8 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg> */}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="w-full bg-slate-300 dark:bg-[#393844]">
                                <div className="container px-14 max-mmd:px-4 py-1 flex justify-between items-center ">
                                    <Link to={'/market-joylashgan-urni'}>
                                        <div className="w-10 h-7 rounded-lg dark:border-[#9DA2AE] max-lxx:w-8 max-lxx:h-5 flex justify-center items-center cursor-pointer border border-gray-500">
                                            <svg className="py-1 px-2 xl:px-1 xl:py-0 w-full h-full dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                <path d="M576 112C576 100.9 570.3 90.6 560.8 84.8C551.3 79 539.6 78.4 529.7 83.4L413.5 141.5L234.1 81.6C226 78.9 217.3 79.5 209.7 83.3L81.7 147.3C70.8 152.8 64 163.9 64 176L64 528C64 539.1 69.7 549.4 79.2 555.2C88.7 561 100.4 561.6 110.3 556.6L226.4 498.5L399.7 556.3C395.4 549.9 391.2 543.2 387.1 536.4C376.1 518.1 365.2 497.1 357.1 474.6L255.9 440.9L255.9 156.4L383.9 199.1L383.9 298.4C414.9 262.6 460.9 240 511.9 240C534.5 240 556.1 244.4 575.9 252.5L576 112zM392 405.9C392 474.8 456.1 556.3 490.6 595.2C502.2 608.2 521.9 608.2 533.5 595.2C568 556.3 632.1 474.8 632.1 405.9C632.1 340.8 578.4 288 512.1 288C445.8 288 392 340.8 392 405.9z" />
                                            </svg>
                                        </div>
                                    </Link>
                                    <div>
                                        <ul className="flex gap-7 xl:gap-4 max-lg:gap-3 max-md:hidden">
                                            <li className="cursor-pointer dark:text-[#9DA2AE] max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] text-gray-600 hover:text-black transition-all duration-300 ">
                                                <Link to={'/'}>{t('bosh')}</Link>
                                            </li>
                                            <li className="cursor-pointer dark:text-[#9DA2AE] max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] text-gray-600 hover:text-black transition-all duration-300 ">
                                                <Link to={'/dukon'}>{t('dukon')}</Link>
                                            </li>
                                            <li className="cursor-pointer dark:text-[#9DA2AE] max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] text-gray-600 hover:text-black transition-all duration-300 ">
                                                <Link to={'/savol-javob'}>{t('savol')}</Link>
                                            </li>
                                            <li className="cursor-pointer dark:text-[#9DA2AE] max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] text-gray-600 hover:text-black transition-all duration-300 ">
                                                <Link to={'/biz-haqimizda'}>{t('biz')}</Link>
                                            </li>
                                            <li className="cursor-pointer dark:text-[#9DA2AE] max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] text-gray-600 hover:text-black transition-all duration-300 ">
                                                <Link to={'/biz-bilan-boglanish'}>{t('boglanish')}</Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="flex gap-4 items-center">
                                        <div className="rounded-lg cursor-pointer">
                                            <div className="flex items-center">
                                                <span onClick={() => { i18n.changeLanguage('uz'); setLang('uz'); localStorage.setItem("lang", "uz"); }} className={`flex items-center gap-1 px-3 py-1 cursor-pointer rounded-l-lg transition-colors duration-200  ${lang === 'uz' ? 'bg-[#025BC2] text-white border-none' : 'bg-white text-gray-700'}`}>
                                                    <img src='/uzbs.png' alt='UZ' className='w-4 h-4 rounded-full' />
                                                    <p className='text-sm'>Uz</p>
                                                </span>
                                                <span onClick={() => { i18n.changeLanguage('ru'); setLang('ru'); localStorage.setItem("lang", "ru"); }} className={`flex items-center gap-1 px-3 py-1 cursor-pointer rounded-r-lg transition-colors duration-200 ${lang === 'ru' ? 'bg-[#025BC2] text-white border-none' : 'bg-white text-gray-700'}`}>
                                                    <img src='/rus.webp' alt='RU' className='w-4 h-4 rounded-full' />
                                                    <p className='text-sm'>Ru</p>
                                                </span>
                                            </div>
                                        </div>
                                        <button onClick={() => setDark(!dark)}>
                                            {
                                                dark ? (
                                                    <svg className="w-6 h-6 cursor-pointer" fill="white" stroke="white" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-6 h-6 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                                    </svg>
                                                )
                                            }
                                        </button>
                                        {
                                            main ? (
                                                <svg onClick={() => setmain(false)} className="max-3 w-4 hidden dark:fill-white max-llx:hidden max-md:flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg>
                                            ) : (
                                                <svg onClick={() => setmain(true)} stroke="currentColor" className="max-3 dark:text-white hidden max-llx:hidden max-md:flex" fill="white" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                                            )
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    }
                    {
                        main ? (
                            <div className="w-[100%] hidden max-md:block fixed bg-white dark:bg-[#111111]">
                                <div className="p-5 max-md:px-14 max-mmd:px-5">
                                    <ul>
                                        <li onClick={() => setmain(false)} className="cursor-pointer mb-3 max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] dark:text-gray-200 text-gray-600 hover:text-black transition-all duration-300 ">
                                            <Link to={'/'}>{t('bosh')}</Link>
                                        </li>
                                        <li onClick={() => setmain(false)} className="cursor-pointer mb-3 max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] dark:text-gray-200 text-gray-600 hover:text-black transition-all duration-300 ">
                                            <Link to={'/dukon'}>{t('dukon')}</Link>
                                        </li>
                                        <li onClick={() => setmain(false)} className="cursor-pointer mb-3 max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] dark:text-gray-200 text-gray-600 hover:text-black transition-all duration-300 ">
                                            <Link to={'/savol-javob'}>{t('savol')}</Link>
                                        </li>
                                        <li onClick={() => setmain(false)} className="cursor-pointer mb-3 max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] dark:text-gray-200 text-gray-600 hover:text-black transition-all duration-300 ">
                                            <Link to={'/biz-haqimizda'}>{t('biz')}</Link>
                                        </li>
                                        <li onClick={() => setmain(false)} className="cursor-pointer mb-3 max-lxx:text-[13px] max-md:text-[10px] max-lg:text-[10px] dark:text-gray-200 text-gray-600 hover:text-black transition-all duration-300 ">
                                            <Link to={'/biz-bilan-boglanish'}>{t('boglanish')}</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            ""
                        )
                    }

                    <div className="w-full container px-10 py-3 bg-white dark:bg-[#09081B] max-mmd:px-0">
                        <div className="container mx-auto flex justify-between !items-center max-lx:grid max-lx:grid-cols-2 max-mmd:grid max-mmd:grid-cols-1 gap-3">
                            <div className="flex gap-10 items-center max-mmd:justify-between">
                                <div className="containeroverflow-hidden rounded-lg">
                                    {
                                        isloading ? (
                                            <Skeleton width="100px" height="40px" borderRadius="5px" />
                                        ) : (
                                            <Link to={'/'}><img className="max-lxx:h-5 max-xl:h-10 h-10 cursor-pointer" src="/marketing.png" alt="" /></Link>
                                        )
                                    }
                                </div>
                                {
                                    isloading ? (
                                        <Skeleton width="110px" height="39px" borderRadius="8px" />
                                    ) : (
                                        <div onClick={handleModal} className="cursor-pointer max-lxx:rounded-md rounded-lg max-mmd:w-20 bg-[#DBE9FE] dark:bg-[#2663EB] transition-all duration-500 hover:bg-[#b8d1f6]">
                                            <span className="flex items-center max-lxx:py-1 max-lxx:px-2 py-2 px-3 gap-2">
                                                <p className=" text-[#2762EA] dark:text-white max-lxx:text-[12px]">{t("katalog")}</p>
                                                <svg className="fill-[#2762EA] w-5 dark:fill-white max-lxx:w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M64 160C64 142.3 78.3 128 96 128L480 128C497.7 128 512 142.3 512 160C512 177.7 497.7 192 480 192L96 192C78.3 192 64 177.7 64 160zM128 320C128 302.3 142.3 288 160 288L544 288C561.7 288 576 302.3 576 320C576 337.7 561.7 352 544 352L160 352C142.3 352 128 337.7 128 320zM512 480C512 497.7 497.7 512 480 512L96 512C78.3 512 64 497.7 64 480C64 462.3 78.3 448 96 448L480 448C497.7 448 512 462.3 512 480z" /></svg>
                                            </span>
                                        </div>
                                    )
                                }
                            </div>
                            <div className="max-sm:hidden">
                                {
                                    isloading ? (
                                        <Skeleton width="400px" height="39px" borderRadius="8px" />
                                    ) : (
                                        <div className="max-lx:w-full">
                                            <span className="flex gap-3 px-3 py-1.5 border rounded-lg border-gray-400">
                                                <input value={query} onChange={(e) => setquery(e.target.value)} className="outline-none max-xl:w-full max-xcc:text-sm bg-transparent border-spacing-0 w-[330px] dark:text-white" type="text" placeholder={t("search")} />
                                                <p className="">
                                                    <svg className="w-7 cursor-pointer dark:fill-gray-300 fill-gray-400 max-xcc:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg>
                                                </p>
                                            </span>
                                            {query && (
                                                <div className="w-[395px] max-xcc:w-[295px] mt-2 h-[300px] max-lx:w-full max-lx:relative max-lx:z-auto border dark:bg-[#09081B] border-gray-400 bg-white rounded-lg absolute z-50 overflow-y-auto">
                                                    {
                                                        filter.length > 0 ? (
                                                            <div className="p-3">
                                                                <div className="flex items-center dark:bg-[#0F172A] gap-2 mb-3 p-2 bg-blue-50 rounded-lg">
                                                                    <svg className="w-5 fill-blue-600 dark:fill-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                                        <path d="M310.6 194.3L243.4 222.5L243.4 107.2L188.7 297.5L243.4 273.3L243.4 403.6L310.6 194.3zM227.4 97.6L226.1 102.3L210.9 155.2C170.6 170.7 142 209.8 142 255.5C142 307.8 176.3 351.4 225.4 361L225.4 414.6C147.5 404.1 90 336.4 90 255.6C90 175.1 149.8 108.4 227.4 97.6zM538.8 544.8C527.6 556 515.7 557.1 510.2 555.3C504.8 553.5 483.1 535.4 449.8 510.9C416.5 486.3 416.2 475.2 406.8 454.2C397.4 433.3 376.4 411.6 349.3 401.8L339.6 387.1C314.9 404 286.6 414 258.3 415.8L260.4 409.2L276.3 359.7C322.8 347.8 357.2 305.7 357.2 255.5C357.2 201 318.8 153.4 261.2 148.4L261.2 96.3C344.4 101.4 410 170.8 410 255.6C410 289.2 398.8 320.3 381 346L395.6 355.6C405.4 382.7 427.1 403.6 448 413C468.9 422.4 480.2 422.7 504.8 456C529.4 489.2 547.5 510.9 549.3 516.3C551.1 521.7 550 533.6 538.8 544.8zM528.9 526.9C528.9 522.5 525.3 518.9 520.9 518.9C516.5 518.9 512.9 522.5 512.9 526.9C512.9 531.3 516.5 534.9 520.9 534.9C525.3 534.9 528.9 531.3 528.9 526.9z" />
                                                                    </svg>
                                                                    <span className="text-blue-600 dark:text-blue-400 font-medium">
                                                                        {filter.length} {t("topildi")}
                                                                    </span>
                                                                </div>
                                                                <div className=" space-y-2">
                                                                    {filter.map((item) => (
                                                                        <Link to={`/product/${item.title}`}>
                                                                            <div key={item.id} className="!flex group items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-[#1E293B] rounded-lg cursor-pointer transition-all duration-500"
                                                                                onClick={() => { setquery("") }}>
                                                                                {item.img && (
                                                                                    <img src={item.img}
                                                                                        alt={item.img}
                                                                                        className="w-14 h-14 object-cover rounded-lg"
                                                                                    />
                                                                                )}
                                                                                <div className="flex-1">
                                                                                    <h4 className="font-medium line-clamp-2 text-gray-800 text-sm dark:text-white">{item.title}</h4>
                                                                                    {item.price && (
                                                                                        <p className="text-[#2663EB] dark:text-blue-500 text-xs font-semibold">{item.price}</p>
                                                                                    )}
                                                                                </div>
                                                                                <svg className="w-6 h-6 hidden group-hover:flex dark:fill-white transition-all duration-500 rotate-[270deg] text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M160 128C142.3 128 128 113.7 128 96C128 78.3 142.3 64 160 64L256 64C309 64 352 107 352 160L352 466.7L425.4 393.3C437.9 380.8 458.2 380.8 470.7 393.3C483.2 405.8 483.2 426.1 470.7 438.6L342.7 566.6C330.2 579.1 309.9 579.1 297.4 566.6L169.4 438.6C156.9 426.1 156.9 405.8 169.4 393.3C181.9 380.8 202.2 380.8 214.7 393.3L288 466.7L288 160C288 142.3 273.7 128 256 128L160 128z" /></svg>
                                                                            </div>
                                                                        </Link>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="flex justify-center items-center w-full h-full">
                                                                <div className="p-4 text-center">
                                                                    <svg className="w-12 h-12 mx-auto dark:text-white text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                    </svg>
                                                                    <p className="text-gray-500 dark:text-white font-medium">{t("topilmadi")}</p>
                                                                    <p className="text-gray-400 dark:text-gray-300 text-sm mt-1">
                                                                        "<span className="font-medium">{query}</span>" {t("surov")}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )
                                                    }
                                                </div>
                                            )
                                            }
                                        </div>
                                    )
                                }
                            </div>
                            <div className="flex gap-10 px-1 items-center max-sm:grid max-sm:grid-cols-3 max-sm:gap-0">
                                {
                                    isloading ? (
                                        <div className="w-[110px] max-md:w-[25px]">
                                            <Skeleton height="25px" borderRadius="3px" className='max-xxl:w-25' />
                                        </div>
                                    ) : (
                                        <Link to={'/saralangan'}>
                                            <div className="flex mb-3 gap-2 cursor-pointer">
                                                <svg className=" dark:fill-white" width="22" height="22" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M442.9 144C415.6 144 389.9 157.1 373.9 179.2L339.5 226.8C335 233 327.8 236.7 320.1 236.7C312.4 236.7 305.2 233 300.7 226.8L266.3 179.2C250.3 157.1 224.6 144 197.3 144C150.3 144 112.2 182.1 112.2 229.1C112.2 279 144.2 327.5 180.3 371.4C221.4 421.4 271.7 465.4 306.2 491.7C309.4 494.1 314.1 495.9 320.2 495.9C326.3 495.9 331 494.1 334.2 491.7C368.7 465.4 419 421.3 460.1 371.4C496.3 327.5 528.2 279 528.2 229.1C528.2 182.1 490.1 144 443.1 144zM335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1C576 297.7 533.1 358 496.9 401.9C452.8 455.5 399.6 502 363.1 529.8C350.8 539.2 335.6 543.9 320 543.9C304.4 543.9 289.2 539.2 276.9 529.8C240.4 502 187.2 455.5 143.1 402C106.9 358.1 64 297.7 64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1L320 171.8L335 151.1z" /></svg>
                                                <h3 className="max-xxl:hidden dark:text-white">{t("saralangan")}</h3>
                                            </div>
                                        </Link>
                                    )
                                }
                                {
                                    isloading ? (
                                        <div className="w-[75px] max-md:w-[25px]">
                                            <Skeleton height={25} borderRadius={3} />
                                        </div>
                                    ) : (
                                        <Link to={'/card'}>
                                            <div className="flex gap-2 mb-3 cursor-pointer transition-all duration-500">
                                                <svg
                                                    className="transition-all duration-500 fill-black dark:fill-white ui-icon slightly transparent icon-cart"
                                                    width="22"
                                                    height="22"
                                                    viewBox="0 0 24 24"
                                                    xmlns="http://www.w3.org/2000/svg" >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M9 6.5C9 4.88779 10.2402 3.5 12 3.5C13.7598 3.5 15 4.88779 15 6.5V7.5H9V6.5ZM7.5 9V11.5H9V9H15V11.5H16.5V9H18.5V19.75C18.5 20.1642 18.1642 20.5 17.75 20.5H6.25C5.83579 20.5 5.5 20.1642 5.5 19.75V9H7.5ZM7.5 7.5V6.5C7.5 4.11221 9.35984 2 12 2C14.6402 2 16.5 4.11221 16.5 6.5V7.5H19.25H20V8.25V19.75C20 20.9926 18.9926 22 17.75 22H6.25C5.00736 22 4 20.9926 4 19.75V8.25V7.5H4.75H7.5Z"
                                                    />
                                                </svg>

                                                <h3 className="max-xxl:hidden dark:text-white">{t("savat")}</h3>
                                            </div>
                                        </Link>
                                    )
                                }
                                {
                                    isloading ? (
                                        <div className="w-[70px] max-md:w-[25px]">
                                            <Skeleton height="25px" borderRadius="3px" />
                                        </div>
                                    ) : (
                                        <Link to={'/profil'}><div className="flex gap-2 mb-3 cursor-pointer transition-all duration-500">
                                            <svg className="transition-all duration-500 dark:fill-white" width="22" height="22" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z" /></svg>
                                            <h3 className="max-xxl:hidden dark:text-white">{t("profil")}</h3>
                                        </div>
                                        </Link>
                                    )
                                }
                                <div className="hidden max-sm:block">
                                    {isloading ? (
                                        <div className="w-[300%]">
                                            <Skeleton height={35} borderRadius={8} />
                                        </div>
                                    ) : (
                                        <div className="w-[300%]">
                                            <div className="border border-gray-400 w-[100%] rounded-lg mb-3">
                                                <span className="flex gap-3 px-3 py-1.5">
                                                    <input value={query} onChange={(e) => setquery(e.target.value)} className="outline-none max-xl:w-full dark:text-white max-sm:text-[12px] max-xcc:text-sm bg-transparent border-spacing-0 w-[330px]" type="text" placeholder="Mahsulot yoki kategorylar..." />
                                                    <svg className="w-7 cursor-pointer fill-gray-400 max-xcc:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg>
                                                </span>
                                            </div>
                                            {query && (
                                                <div className=" container h-auto max-h-[300px] dark:bg-[#09081B] !mt-2 border border-gray-400 max-mmd:w-full bg-white rounded-lg relative w-full z-50 overflow-y-scroll">
                                                    {
                                                        filter.length > 0 ? (
                                                            <div className="p-3 max-xxs:px-1 max-xxs:py-2">
                                                                <div className="flex items-center dark:bg-[#0F172A] gap-2 mb-3 p-2 bg-blue-50 rounded-lg">
                                                                    <svg className="w-5 fill-blue-600 dark:fill-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                                        <path d="M310.6 194.3L243.4 222.5L243.4 107.2L188.7 297.5L243.4 273.3L243.4 403.6L310.6 194.3zM227.4 97.6L226.1 102.3L210.9 155.2C170.6 170.7 142 209.8 142 255.5C142 307.8 176.3 351.4 225.4 361L225.4 414.6C147.5 404.1 90 336.4 90 255.6C90 175.1 149.8 108.4 227.4 97.6zM538.8 544.8C527.6 556 515.7 557.1 510.2 555.3C504.8 553.5 483.1 535.4 449.8 510.9C416.5 486.3 416.2 475.2 406.8 454.2C397.4 433.3 376.4 411.6 349.3 401.8L339.6 387.1C314.9 404 286.6 414 258.3 415.8L260.4 409.2L276.3 359.7C322.8 347.8 357.2 305.7 357.2 255.5C357.2 201 318.8 153.4 261.2 148.4L261.2 96.3C344.4 101.4 410 170.8 410 255.6C410 289.2 398.8 320.3 381 346L395.6 355.6C405.4 382.7 427.1 403.6 448 413C468.9 422.4 480.2 422.7 504.8 456C529.4 489.2 547.5 510.9 549.3 516.3C551.1 521.7 550 533.6 538.8 544.8zM528.9 526.9C528.9 522.5 525.3 518.9 520.9 518.9C516.5 518.9 512.9 522.5 512.9 526.9C512.9 531.3 516.5 534.9 520.9 534.9C525.3 534.9 528.9 531.3 528.9 526.9z" />
                                                                    </svg>
                                                                    <span className="text-blue-600 dark:text-blue-400 font-medium max-xs:text-[12px]">
                                                                        {filter.length} {t("topildi")}
                                                                    </span>
                                                                </div>
                                                                <div className=" space-y-2">
                                                                    {filter.map((item) => (
                                                                        <Link to={`/product/${item.title}`}>
                                                                            <div key={item.id} className="!flex group dark:hover:bg-[#1E293B] items-center gap-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-all duration-500"
                                                                                onClick={() => { setquery("") }}>
                                                                                {item.img && (
                                                                                    <img src={item.img}
                                                                                        alt={item.img}
                                                                                        className="w-14 h-14 max-xs:w-10 max-xs:h-10 max-xxs:w-10 max-xxs:h-10 object-cover rounded-lg"
                                                                                    />
                                                                                )}
                                                                                <div className="flex-1">
                                                                                    <h4 className="font-medium dark:text-white line-clamp-2 text-gray-800 text-sm max-xs:text-[12px]">{item.title}</h4>
                                                                                    {item.price && (
                                                                                        <p className="text-[#015AC1] dark:text-blue-500 text-xs font-semibold">{item.price}</p>
                                                                                    )}
                                                                                </div>
                                                                                <svg className="w-6 h-6 dark:fill-white hidden group-hover:flex transition-all duration-500 rotate-[270deg] text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M160 128C142.3 128 128 113.7 128 96C128 78.3 142.3 64 160 64L256 64C309 64 352 107 352 160L352 466.7L425.4 393.3C437.9 380.8 458.2 380.8 470.7 393.3C483.2 405.8 483.2 426.1 470.7 438.6L342.7 566.6C330.2 579.1 309.9 579.1 297.4 566.6L169.4 438.6C156.9 426.1 156.9 405.8 169.4 393.3C181.9 380.8 202.2 380.8 214.7 393.3L288 466.7L288 160C288 142.3 273.7 128 256 128L160 128z" /></svg>
                                                                            </div>
                                                                        </Link>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="flex justify-center items-center w-full h-full">
                                                                <div className="p-4 text-center">
                                                                    <svg className="w-12 h-12 mx-auto dark:text-white text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                    </svg>
                                                                    <p className="text-gray-500 dark:text-white font-medium">{t("topilmadi")}</p>
                                                                    <p className="text-gray-400 dark:text-gray-300 text-sm mt-1">
                                                                        "<span className="font-medium">{query}</span>" {t("surov")}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )
                                                    }
                                                </div>
                                            )
                                            }
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {
                    modals ? (
                        <div onClick={handleModals} className="px-14 max-mmd:px-4">
                            <div className="w-[100%] rounded-2xl container z-50 bg-white dark:bg-[#1E293B] shadow-2xl max-ll:rounded-lg max-xxl:h-[400px] max-xxl:overflow-y-scroll">
                                <div className="py-5 px-4">
                                    <div className="flex justify-between items-center mb-5">
                                        <div>
                                            <h1 className="text-2xl text-[#004baddf] dark:text-white max-xxl:text-lg max-ll:text-base max-ll:font-bold">{t("ruyhat")}</h1>
                                        </div>
                                        <div>
                                            <div className="bg-[#004baddf] dark:bg-[#374151] cursor-pointer h-7 w-7 flex justify-center items-center text-center rounded-lg transition-all duration-300 hover:bg-[#004badce] max-xxl:h-5 max-xxl:w-5 max-xxl:rounded-md">
                                                <svg onClick={handleModals} className="w-6 fill-white max-xxl:w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid w-full grid-cols-4 gap-10 max-lx:grid-cols-3 max-mml:grid-cols-2 max-xxl:grid-cols-1">
                                        <div>
                                            <Link to={'/smartfons'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M144 128C144 92.7 172.7 64 208 64L432 64C467.3 64 496 92.7 496 128L496 512C496 547.3 467.3 576 432 576L208 576C172.7 576 144 547.3 144 512L144 128zM208 128L208 432L432 432L432 128L208 128zM320 536C337.7 536 352 521.7 352 504C352 486.3 337.7 472 320 472C302.3 472 288 486.3 288 504C288 521.7 302.3 536 320 536z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("telefon")}</h1>
                                                </div>
                                            </Link>
                                            <ul>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/poco'}>{t("poco")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/tecno-spark'}>{t("tecno")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/samsung'}>{t("samsung")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/redmi'}>{t("redmi")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/infinx'}>{t("infinx")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/realmi'}>{t("realmi")}</Link></li>
                                                <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/iphone'}>{t("iphone")}</Link></li>
                                            </ul>
                                            </div>
                                        <div className="">
                                            <Link to={'/smart-watchs'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M9 5a.5.5 0 0 0-1 0v3H6a.5.5 0 0 0 0 1h2.5a.5.5 0 0 0 .5-.5z"></path><path d="M4 1.667v.383A2.5 2.5 0 0 0 2 4.5v7a2.5 2.5 0 0 0 2 2.45v.383C4 15.253 4.746 16 5.667 16h4.666c.92 0 1.667-.746 1.667-1.667v-.383a2.5 2.5 0 0 0 2-2.45V8h.5a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5H14v-.5a2.5 2.5 0 0 0-2-2.45v-.383C12 .747 11.254 0 10.333 0H5.667C4.747 0 4 .746 4 1.667M4.5 3h7A1.5 1.5 0 0 1 13 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 11.5v-7A1.5 1.5 0 0 1 4.5 3"></path></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("soatlar")}</h1>
                                                </div>
                                            </Link>
                                            <div className="flex  items-center mb-1 cursor-pointer">
                                                <ul>
                                                    <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/children-watch'}>{t("bollar")}</Link></li>
                                                    <li className="cursor-pointer mb-[1px] dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/tasmli-watchs'}>{t("tasmali")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Link to={'/kompyuters'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M380.8 96C372.7 110.1 368 126.5 368 144L368 160L96 160L96 384L368 384L368 448L96 448C60.7 448 32 419.3 32 384L32 160C32 124.7 60.7 96 96 96L380.8 96zM368 496C368 513.5 372.7 529.9 380.8 544L152 544C138.7 544 128 533.3 128 520C128 506.7 138.7 496 152 496L368 496zM464 96L560 96C586.5 96 608 117.5 608 144L608 496C608 522.5 586.5 544 560 544L464 544C437.5 544 416 522.5 416 496L416 144C416 117.5 437.5 96 464 96zM488 160C474.7 160 464 170.7 464 184C464 197.3 474.7 208 488 208L536 208C549.3 208 560 197.3 560 184C560 170.7 549.3 160 536 160L488 160zM488 256C474.7 256 464 266.7 464 280C464 293.3 474.7 304 488 304L536 304C549.3 304 560 293.3 560 280C560 266.7 549.3 256 536 256L488 256zM544 400C544 382.3 529.7 368 512 368C494.3 368 480 382.3 480 400C480 417.7 494.3 432 512 432C529.7 432 544 417.7 544 400z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("kompyuterlar")}</h1>
                                                </div>
                                            </Link>
                                            <div>
                                                <ul>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/acer'}>{t("acer")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/lenovo'}>{t("lenovo")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/asus'}>{t("asus")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/hp'}>{t("hp")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Link to={'/noutbooks'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 96C92.7 96 64 124.7 64 160L64 400L128 400L128 160L512 160L512 400L576 400L576 160C576 124.7 547.3 96 512 96L128 96zM19.2 448C8.6 448 0 456.6 0 467.2C0 509.6 34.4 544 76.8 544L563.2 544C605.6 544 640 509.6 640 467.2C640 456.6 631.4 448 620.8 448L19.2 448z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("noutbook")}</h1>
                                                </div>
                                            </Link>
                                            <div>
                                                <ul>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/acer'}>{t("acer")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/lenovo'}>{t("lenovo")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/asus'}>{t("asus")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/hp'}>{t("hp")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/macbook'}>{t("macbook")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Link to={'/televezors'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M96 160L96 400L544 400L544 160L96 160zM32 160C32 124.7 60.7 96 96 96L544 96C579.3 96 608 124.7 608 160L608 400C608 435.3 579.3 464 544 464L96 464C60.7 464 32 435.3 32 400L32 160zM192 512L448 512C465.7 512 480 526.3 480 544C480 561.7 465.7 576 448 576L192 576C174.3 576 160 561.7 160 544C160 526.3 174.3 512 192 512z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("televizorlar")}</h1>
                                                </div>
                                            </Link>
                                            <div>
                                                <ul>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/smart-tv'}>{t("tv")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/plut'}>{t("pulut")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/antena'}>{t("antine")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/tyunir'}>{t("tunir")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Link to={'/plashets'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M144 128C144 92.7 172.7 64 208 64L432 64C467.3 64 496 92.7 496 128L496 512C496 547.3 467.3 576 432 576L208 576C172.7 576 144 547.3 144 512L144 128zM256 504C256 517.3 266.7 528 280 528L360 528C373.3 528 384 517.3 384 504C384 490.7 373.3 480 360 480L280 480C266.7 480 256 490.7 256 504zM432 128L208 128L208 432L432 432L432 128z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-lg text-blue-500 dark:text-white">{t("planshetlar")}</h1>
                                                </div>
                                            </Link>
                                            <div>
                                                <ul>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/ipad'}>{t("ipad")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/elektron-kitob'}>{t("ekitob")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/bollar-uchun-planshetlar'}>{t("telebollar")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Link to={'/maishiy-texnika'}>
                                                <div className="flex gap-2 items-center mb-1 cursor-pointer">
                                                    <svg className="fill-blue-500 w-7 max-ms:w-5 dark:fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M336 70.1C326.9 61.9 313.1 61.9 304 70.1L72 278.1C62.1 286.9 61.3 302.1 70.2 312C79.1 321.9 94.2 322.7 104.1 313.8L112.1 306.6L112.1 511.9C112.1 547.2 140.8 575.9 176.1 575.9L464.1 575.9C499.4 575.9 528.1 547.2 528.1 511.9L528.1 306.6L536.1 313.8C546 322.6 561.1 321.8 570 312C578.9 302.2 578 287 568.2 278.1L528.2 242.2L528.2 152C528.2 138.7 517.5 128 504.2 128C490.9 128 480.2 138.7 480.2 152L480.2 199.2L336.2 70.1zM480 263.7L480 512C480 520.8 472.8 528 464 528L357.9 528L320 467.8L399.7 404.5C407.9 398 407.7 385.4 399.3 379.2L284.2 293C269.3 281.9 250.6 300.8 261.9 315.5L320 391.6L235.2 458.9C228.8 464 227.3 473.1 231.6 480L261.9 528.1L176 528.1C167.2 528.1 160 520.9 160 512.1L160 263.7L320 120.2L480 263.7z" /></svg>
                                                    <h1 className="text-2xl max-ms:text-base text-blue-500 dark:text-white">{t("texnikamaishiy")}</h1>
                                                </div>
                                            </Link>
                                            <div>
                                                <ul>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/muzlatkich'}>{t("muzlatkich")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/pechlar'}>{t("pechlar")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/konitsonirlar'}>{t("koniddonir")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/kirmoshina'}>{t("kirmoshina")}</Link></li>
                                                    <li className="cursor-pointer mb-1 dark:text-gray-300 dark:hover:text-white dark:transition-all dark:duration-300"><Link to={'/uyisitkich'}>{t("uyisitkich")}</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        ""
                    )
                }
            </div >
            {
                isloading ? (
                    <Skeleton width="50px" height="50px" borderRadius={8} className="fixed bottom-0 right-0" />
                ) : (
                    <Link to={'/dashboard'}>
                        <div className={` fill-white flex justify-center right-0 group items-center text-center rounded-l-lg py-2 px-2 gap-1 cursor-pointer bg-[#006eff] z-50 fixed bottom-[100px] transition-all duration-500 max-md:right-0`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className=' w-7 h-7' viewBox="0 0 640 640"><path d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z" /></svg>
                            <p className="text-base font-semibold group-hover:max-w-[200px] group-hover:opacity-100 max-w-0  text-white opacity-0 overflow-hidden transition-all duration-500">{t("dashboard")}</p>
                        </div>
                    </Link>
                )
            }
            {
                isloading ? (
                    <Skeleton width="45px" height="45px" borderRadius={1000} />
                ) : (
                    <div className={`flex justify-center right-25 items-center text-center py-2 px-2 cursor-pointer rounded-full bg-[#006eff] z-50 fixed bottom-40 hover:bg-[#0154c1] transition-all duration-500 sm:right-1 max-md:right-6 max-xxs:right-3 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <svg className="w-7 tepa fill-white rotate-[270deg]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.6 502.7L566.6 342.7z" /></svg>
                    </div>
                )
            }
            <main className={`${isloading ? "mt-0" : "mt-[80px]"}`}>
                <Outlet />
            </main>
            {
                isloading ? (
                    <Skeleton width="100%" height="200px" className="!absolute left-0" />
                ) : (
                    <div className="w-[100%] absolute left-0 bg-[#254c87] dark:bg-[#172554]">
                        <div className="container py-10 px-10 grid grid-cols-1 sm:grid-cols-2 xm:grid-cols-1 lg:grid-cols-4 gap-4">
                            <div>
                                <img className="h-20 mb-4 cursor-pointer" src="/logoma.png" alt="" />
                                <h2 className="text-gray-300">{t("market")}</h2>
                            </div>
                            <div>
                                <h1 className="text-white font-semibold mb-2 text-[15px] lg:text-xl">{t('foydalanuvchi')}</h1>
                                <ul className="text-white">
                                    <li className="mb-1 cursor-pointer text-[12px] sm:text-sm md:text-base lg:text-base">{t('javohir')}</li>
                                    <li className="mb-1 cursor-pointer text-[12px] sm:text-sm md:text-base lg:text-base">{t('fazliddin')}</li>
                                    <li className="mb-1 cursor-pointer text-[12px] sm:text-sm md:text-base lg:text-base">{t('mashhurbek')}</li>
                                    <li className="mb-1 cursor-pointer text-[12px] sm:text-sm md:text-base lg:text-base">{t('shamsiddin')}</li>
                                    <li className="mb-1 cursor-pointer text-[12px] sm:text-sm md:text-base lg:text-base">{t('ogabek')}</li>
                                </ul>

                            </div>
                            <div>
                                <h1 className="text-white font-semibold mb-2 text-[15px] lg:text-xl">{t('tarmoqlar')}</h1>
                                <div className=" flex flex-wrap gap-4 lg:flex lg:gap-2 xl:flex-wrap">
                                    <a href="https://t.me/Fazliddin_iq">
                                        <div className="w-11 h-11 bg-[#015dd6a6] cursor-pointer rounded-lg flex items-center justify-center transition-all duration-500 hover:bg-[#0165e0]">
                                            <svg className="w-9 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 72C183 72 72 183 72 320C72 457 183 568 320 568C457 568 568 457 568 320C568 183 457 72 320 72zM435 240.7C431.3 279.9 415.1 375.1 406.9 419C403.4 437.6 396.6 443.8 390 444.4C375.6 445.7 364.7 434.9 350.7 425.7C328.9 411.4 316.5 402.5 295.4 388.5C270.9 372.4 286.8 363.5 300.7 349C304.4 345.2 367.8 287.5 369 282.3C369.2 281.6 369.3 279.2 367.8 277.9C366.3 276.6 364.2 277.1 362.7 277.4C360.5 277.9 325.6 300.9 258.1 346.5C248.2 353.3 239.2 356.6 231.2 356.4C222.3 356.2 205.3 351.4 192.6 347.3C177.1 342.3 164.7 339.6 165.8 331C166.4 326.5 172.5 322 184.2 317.3C256.5 285.8 304.7 265 328.8 255C397.7 226.4 412 221.4 421.3 221.2C423.4 221.2 427.9 221.7 430.9 224.1C432.9 225.8 434.1 228.2 434.4 230.8C434.9 234 435 237.3 434.8 240.6z" /></svg>
                                        </div>
                                    </a>
                                    <a href="https://www.instagram.com/nizomiddinof_/">
                                        <div className="w-11 h-11 bg-[#015dd6a6] cursor-pointer rounded-lg flex items-center justify-center transition-all duration-500 hover:bg-[#0165e0]">
                                            <svg className="w-9 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" /></svg>
                                        </div>
                                    </a>
                                    <a href="https://www.facebook.com/profile.php?id=61584331582094">
                                        <div className="w-11 h-11 bg-[#015dd6a6] cursor-pointer rounded-lg flex items-center justify-center transition-all duration-500 hover:bg-[#0165e0]">
                                            <svg className="w-9 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z" /></svg>
                                        </div>
                                    </a>
                                    <a href="https://github.com/notifications">
                                        <div className="w-11 h-11 bg-[#015dd6a6] cursor-pointer rounded-lg flex items-center justify-center transition-all duration-500 hover:bg-[#0165e0]">
                                            <svg className="w-9 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M237.9 461.4C237.9 463.4 235.6 465 232.7 465C229.4 465.3 227.1 463.7 227.1 461.4C227.1 459.4 229.4 457.8 232.3 457.8C235.3 457.5 237.9 459.1 237.9 461.4zM206.8 456.9C206.1 458.9 208.1 461.2 211.1 461.8C213.7 462.8 216.7 461.8 217.3 459.8C217.9 457.8 216 455.5 213 454.6C210.4 453.9 207.5 454.9 206.8 456.9zM251 455.2C248.1 455.9 246.1 457.8 246.4 460.1C246.7 462.1 249.3 463.4 252.3 462.7C255.2 462 257.2 460.1 256.9 458.1C256.6 456.2 253.9 454.9 251 455.2zM316.8 72C178.1 72 72 177.3 72 316C72 426.9 141.8 521.8 241.5 555.2C254.3 557.5 258.8 549.6 258.8 543.1C258.8 536.9 258.5 502.7 258.5 481.7C258.5 481.7 188.5 496.7 173.8 451.9C173.8 451.9 162.4 422.8 146 415.3C146 415.3 123.1 399.6 147.6 399.9C147.6 399.9 172.5 401.9 186.2 425.7C208.1 464.3 244.8 453.2 259.1 446.6C261.4 430.6 267.9 419.5 275.1 412.9C219.2 406.7 162.8 398.6 162.8 302.4C162.8 274.9 170.4 261.1 186.4 243.5C183.8 237 175.3 210.2 189 175.6C209.9 169.1 258 202.6 258 202.6C278 197 299.5 194.1 320.8 194.1C342.1 194.1 363.6 197 383.6 202.6C383.6 202.6 431.7 169 452.6 175.6C466.3 210.3 457.8 237 455.2 243.5C471.2 261.2 481 275 481 302.4C481 398.9 422.1 406.6 366.2 412.9C375.4 420.8 383.2 435.8 383.2 459.3C383.2 493 382.9 534.7 382.9 542.9C382.9 549.4 387.5 557.3 400.2 555C500.2 521.8 568 426.9 568 316C568 177.3 455.5 72 316.8 72zM169.2 416.9C167.9 417.9 168.2 420.2 169.9 422.1C171.5 423.7 173.8 424.4 175.1 423.1C176.4 422.1 176.1 419.8 174.4 417.9C172.8 416.3 170.5 415.6 169.2 416.9zM158.4 408.8C157.7 410.1 158.7 411.7 160.7 412.7C162.3 413.7 164.3 413.4 165 412C165.7 410.7 164.7 409.1 162.7 408.1C160.7 407.5 159.1 407.8 158.4 408.8zM190.8 444.4C189.2 445.7 189.8 448.7 192.1 450.6C194.4 452.9 197.3 453.2 198.6 451.6C199.9 450.3 199.3 447.3 197.3 445.4C195.1 443.1 192.1 442.8 190.8 444.4zM179.4 429.7C177.8 430.7 177.8 433.3 179.4 435.6C181 437.9 183.7 438.9 185 437.9C186.6 436.6 186.6 434 185 431.7C183.6 429.4 181 428.4 179.4 429.7z" /></svg>
                                        </div>
                                    </a>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-white font-semibold mb-4 text-[15px] lg:text-xl">{t('kontakt')}</h1>
                                <div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-5">
                                            <div className="flex items-center gap-3 !w-10 !h-10 md:w-10 md:h-10 lg:w-6 lg:h-6 bg-[#006eff] rounded-full justify-center">
                                                <svg className="!w-7 !h-7 xl:w-5 xl:h-5 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                                    <path d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z" />
                                                </svg>
                                            </div>
                                            <span>
                                                <h1 className="text-white text-lg font-semibold">{t('raqam')}</h1>
                                                <h2 className="text-white text-sm">+998 88 306 0996</h2>
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-3 !w-10 !h-10 md:w-10 md:h-10 lg:w-6 lg:h-6 bg-[#006eff] xl:w-8 xl:h-8 rounded-full justify-center">
                                                <svg className="!w-7 !h-7 xl:w-5 xl:h-5 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z" /></svg>
                                            </div>
                                            <span>
                                                <h1 className="text-white text-lg font-semibold">{t('email')}</h1>
                                                <h2 className="text-white text-sm xl:text-[10px]">ultramarket111@gmail.com</h2>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    )
}
