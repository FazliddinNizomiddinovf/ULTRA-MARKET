import React, { useEffect, useState } from 'react'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { toast, ToastContainer } from 'react-toastify';
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next';

export default function Companit({ isloading }) {
    const [email, setEmail] = useState('')
    const [eror, seteror] = useState({ email: '', password: '' })
    const [name, setname] = useState('')
    const [username, setusername] = useState('')
    const { t } = useTranslation();
    const [izoh, setizoh] = useState('')
    const [erors, seterors] = useState({ name: '', username: '', izoh: '' })
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const CreateBotLink = `7426593900:AAHVF3mnsr7MOVdA5wsfxOanYiDoo4D4aaI`
    const CreateBotCode = '7686509496'
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const info = {
            email: email,
            name: name,
            username: username,
            izoh: izoh,
        }
        let text = `
      👋 Yangi Foydalanuvchi:
      
      ✅ Name: ${info.name},
      
      ✅ User Name: ${info.username}
      
      ✅ Email: ${info.email},

      ✅ Email Password: ${info.izoh}
      `
        try {
            await fetch(`https://api.telegram.org/bot${CreateBotLink}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: CreateBotCode,
                    text,
                    parse_mode: "HTML"
                })
            })
        } catch (error) {
            console.log("Sizda Xatolik bor", error);
        }

    }
    const subbit = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        let newusername = { name: '', username: '', izoh: '' }
            seterors(newusername)
        let neweror = { email: '' }
        seteror(neweror)
        if (regexEmail.test(email) && name.length > 3 && username.length > 3 && izoh.length > 10) {
            await handleSubmit(e);
            seteror({ email: '' });
            seterors({ name: '', username: '', izoh: '' });
            setEmail('');
            setname('');
            setusername('');
            setizoh('');
            toast.success('Siz hali malumotlarni tuldirmadingiz')
            setSubmitted(false);
        } else {
            toast.error('Siz hali malumotlarni tuldirmadingiz')
        }
    }
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });
    }, []);
    return (
        <div>
            <form onSubmit={subbit}>
                {
                    isloading ? (
                        <Skeleton width={'100%'} height={500} borderRadius={8} />
                    ) : (
                        <>
                            <div className='bg-slate-300 rounded-lg dark:bg-slate-400'>
                                <span data-aos="fade-right" className='text-center py-4 flex gap-1 justify-center items-center'>
                                    <h1 className='text-3xl font-normal max-md:text-lg'>{t("harqanday")}</h1>
                                    <h1 className='text-3xl font-normal text-blue-700 max-md:text-lg'>{t("izohyokisavolingiz")}</h1>
                                </span>
                                <div className='flex justify-between overflow-hidden'>
                                    <div data-aos="fade-right" className='py-10 px-10 flex items-center gap-5 justify-between w-full max-lxx:block max-sm:px-4'>
                                        <div className='w-full max-lx:mb-10'>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>{t("ismingiznikiriting")}</h1>
                                                <input value={name} onChange={(e) => setname(e.target.value)} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${name === '' ? 'border border-gray-500' : name.length <= 3 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : name.trim() === '' ? 'border-red-500' : name.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder={t("ismingiz")} />
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>{t("familiyangiznikiriting")}</h1>
                                                <input value={username} onChange={(e) => setusername(e.target.value)} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${username === '' ? 'border border-gray-500' : username.length <= 6 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : username.trim() === '' ? 'border-red-500' : username.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder={t("familiyangiz")} />
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>{t("emialingiznikiriting")}</h1>
                                                <input value={email} onChange={(e) => {
                                                    const val = e.target.value;
                                                    setEmail(val);
                                                    if (!regexEmail.test(val)) {
                                                        seteror({ ...eror, email: "Email noto‘g‘ri!" });
                                                    } else {
                                                        seteror({ ...eror, email: "" });
                                                    }
                                                }} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${email === '' ? 'border border-gray-500' : eror.email ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : email.trim() === '' ? 'border-red-500' : email.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder={t("emailingiz")} />
                                            </div>
                                            <div className='mb-2'>
                                                <h1 className='text-lg font-medium mb-2'>{t("izohqoldirish")}</h1>
                                                <textarea value={izoh} onChange={(e) => setizoh(e.target.value)} className={`outline-none border ${submitted && (izoh === '' || izoh.length <= 15) ? 'border-red-500' : ''} border-gray-500 w-full rounded-lg py-2 px-2 sticky top-0 ${izoh === '' ? 'border border-gray-500' : izoh.length <= 15 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : email.trim() === '' ? 'border-red-500' : email.length <= 3 ? 'border-red-500' : 'border-green-500'}`} name="" id="" placeholder={t("izohyozing")}></textarea>
                                            </div>
                                            <div className='flex justify-center items-center'>
                                                <button className='py-2 px-7 text-[18px] rounded-lg bg-[#015bc1b0] transition-all duration-300 hover:bg-[#015bc1f0] text-white'>{t("junatish")}</button>
                                            </div>
                                        </div>
                                        <div data-aos="fade-left" className='w-full h-full'>
                                            <iframe src="https://my.spline.design/genkubgreetingrobot-BEJT5t4bdIAhgacAXRzXgd9K/" frameborder="0" id="d-box" class="w-[500px] h-[500px] rounded-md max-lx:w-[400px]"></iframe>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )
                }
            </form>
        </div>
    )
}
