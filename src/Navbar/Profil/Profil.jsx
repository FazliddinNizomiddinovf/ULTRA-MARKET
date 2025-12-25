import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Skeleton from 'react-loading-skeleton'
import { toast } from 'react-toastify'

export default function Profil({ isloading }) {
    const [name, setname] = useState('')
    const [email, setemail] = useState('')
    const { t } = useTranslation()
    const [img, setimg] = useState('')
    const [save, setsave] = useState(false)
    useEffect(() => {
        const savename = localStorage.getItem('name')
        const saveemail = localStorage.getItem('email')
        const saveimg = localStorage.getItem('img')

        if (savename && saveemail && saveimg) {
            setname(savename)
            setemail(saveemail)
            setimg(saveimg)
            setsave(true)
        }
    }, [])
    const handsave = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = () => setimg(reader.result);
        reader.readAsDataURL(file);
    }
    const profilsave = () => {
        if (!name || !email || !img) {
            toast.error("Iltimos malumotlarni tuldiring")
            return;
        }
        localStorage.setItem('name', name)
        localStorage.setItem('email', email)
        localStorage.setItem('img', img)


        setsave(true)
    }
    const loginout = () => {
        localStorage.removeItem('name')
        localStorage.removeItem('email')
        localStorage.removeItem('img')
        setemail('')
        setname('')
        setimg('')
        setsave(false)
    }
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return (
        <div className='py-10 px-10 w-full flex justify-center items-center max-lx:py-20 max-mmd:py-28 max-mmd:px-0'>
            {
                isloading ? (
                    <div className='max-ll:px-10 overflow-hidden flex justify-center items-center rounded-xl'>
                        <Skeleton width="650px" height="400px" borderRadius="12px" />
                    </div>
                ) : (
                    <div className='py-5 px-10 shadow-2xl bg-white rounded-xl max-xxs:px-4 dark:bg-gray-300'>
                        {
                            save ? (
                                <div className='text-center'>
                                    <h1 className='text-center text-4xl mb-10 px-32 font-semibold max-mmd:text-lg max-mmd:px-4 max-xs:px-0 max-xxs:font-bold'>{t("meningprofilim")}</h1>
                                    <div className='w-full flex justify-center items-center'>
                                        <img className='w-32 mb-3 h-32 rounded-full max-xxs:w-20 max-xxs:h-20' src={img} alt="" />
                                    </div>
                                    <h1 className='mb-3 text-xl font-semibold max-xxs:text-lg'>{t("ismi")}: {name}</h1>
                                    <h1 className='mb-6 text-xl font-semibold max-xxs:text-lg'>{t("emaili")}: {email}</h1>
                                    <div className='flex justify-center items-center gap-5 max-xxs:gap-2'>
                                        <button onClick={loginout} className='py-2 text-lg flex justify-center items-center gap-2 text-white px-5 bg-red-600 rounded-xl max-xxs:px-3 max-xxs:text-base'><svg className='w-6 fill-white max-xxs:w-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L160 96C107 96 64 139 64 192L64 448C64 501 107 544 160 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480C142.3 480 128 465.7 128 448L128 192C128 174.3 142.3 160 160 160L224 160zM566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L438.6 169.3C426.1 156.8 405.8 156.8 393.3 169.3C380.8 181.8 380.8 202.1 393.3 214.6L466.7 288L256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L466.7 352L393.3 425.4C380.8 437.9 380.8 458.2 393.3 470.7C405.8 483.2 426.1 483.2 438.6 470.7L566.6 342.7z" /></svg>{t("chiqish")}</button>
                                        <button onClick={() => setsave(false)} className='py-2 text-lg flex justify-center items-center gap-2 text-white px-5 bg-yellow-600 rounded-xl max-xxs:px-3 max-xxs:text-base'><svg className='w-6 fill-white max-xxs:w-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 576 171.4C576 190.5 568.4 209 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z" /></svg>{t("tahrirlash")}</button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h1 className='text-center text-4xl mb-5 px-10 font-semibold max-mmd:text-lg max-mmd:px-4 max-xs:px-0 max-xxs:font-bold'>{t("profilyaratishyokitahrirlash")}</h1>
                                    <span>
                                        <p className='mb-2 text-base font-medium'>{t("ismingiz")}</p>
                                        <input value={name} onChange={(e) => setname(e.target.value)} className={`py-2 px-3 mb-7 rounded-lg dark:border-white w-full border border-gray-300 outline-none ${!profilsave ? 'border-red-500' : name.trim() === '' ? 'border-gray-300' : name.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder={t("ismingiz")} />
                                    </span>
                                    <span>
                                        <p className='mb-2 text-base font-medium'>{t("emailingiz")}</p>
                                        <input value={email} onChange={(e) => setemail(e.target.value)} className={`py-2 px-3 mb-7 rounded-lg dark:border-white w-full border border-gray-300 outline-none ${email === '' ? 'border-gray-300' : regexEmail.test(email) ? 'border-green-500 text-green-500' : 'border-red-500 text-red-500'}`} type="text" placeholder={t("emailingiz")} />
                                    </span>
                                    <span>
                                        <p className='mb-2 text-base font-medium'>{t("rasmyuklang")}</p>
                                        <input onChange={handsave} className={`py-2 px-3 mb-7 rounded-lg w-full border border-gray-300 dark:bg-white outline-none ${profilsave ? 'border-gray-300' : img === '' ? 'border-red-500' : 'border-green-500'}`} type="file" placeholder='Emailingiz' />
                                    </span>
                                    <button onClick={profilsave} className='py-2 px-4 w-full rounded-lg gap-1 mb-3 border-none text-white font-semibold text-lg bg-[#2762EA] dark:bg-[#0953f2] flex items-center justify-center text-center'><svg className='w-6 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M160 144C151.2 144 144 151.2 144 160L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 237.3C496 233.1 494.3 229 491.3 226L416 150.6L416 240C416 257.7 401.7 272 384 272L224 272C206.3 272 192 257.7 192 240L192 144L160 144zM240 144L240 224L368 224L368 144L240 144zM96 160C96 124.7 124.7 96 160 96L402.7 96C419.7 96 436 102.7 448 114.7L525.3 192C537.3 204 544 220.3 544 237.3L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160zM256 384C256 348.7 284.7 320 320 320C355.3 320 384 348.7 384 384C384 419.3 355.3 448 320 448C284.7 448 256 419.3 256 384z" /></svg>{t("saqlash")}</button>
                                </>
                            )
                        }
                    </div>
                )
            }
        </div>
    )
}
