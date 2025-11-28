import React, { useEffect, useState } from 'react'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { toast } from 'react-toastify';
import AOS from "aos";
import "aos/dist/aos.css";

export default function Companit({ isloading }) {
    const [email, setEmail] = useState('')
    const [eror, seteror] = useState({ email: '' })
    const [name, setname] = useState('')
    const [username, setusername] = useState('')
    const [izoh, setizoh] = useState('')
    const [erors, seterors] = useState({ name: '', username: '', izoh: '' })
    const [messegn, setmessign] = useState(false)
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const CreateBotLink = `7426593900:AAHVF3mnsr7MOVdA5wsfxOanYiDoo4D4aaI`
    const CreateBotCode = '7686509496'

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

      ✅ Email: ${info.email},

      ✅ Name: ${info.name},
      
      ✅ User Name: ${info.username}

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

        let newusername = { name: '', username: '', izoh: '' }
        if (name.length <= 3) newusername.name = "Ismingiz kamida 3 ta belgi bo‘lishi kerak."
        if (username.length <= 5) newusername.username = "Familiyangiz kamida 5 ta belgi bo‘lishi kerak."
        if (izoh.length <= 10) newusername.izoh = "Izohingiz kamida 10 ta belgi bo‘lishi kerak. Iltimos izohingizni yozing."
        seterors(newusername)


        let neweror = { email: '' }
        if (!regexEmail.test(email)) neweror.email = "Faqat @gmail.com email manzili qabul qilinadi."
        seteror(neweror)

        if (!messegn) {
            toast.error('Iltimos yuborish uchun Chexboksni bosing');
            return;
        } else {
            toast.success('Malutlaringiz botga yoborildi')
        }
        if (regexEmail.test(email) && name.length > 3 && username.length > 3 && izoh.length > 10) {
            await handleSubmit(e);
            seteror({ email: '' });
            seterors({ name: '', username: '', izoh: '' });
            setEmail('');
            setname('');
            setusername('');
            setizoh('');
            setmessign(false)
        } else {
            console.log('sucse');
        }
    }
    useEffect(() => {
        AOS.init({
            duration: 900,
            once: false
        });
    }, []);
    return (
        <div data-aos="flip-up">
            <form onSubmit={subbit}>
                {
                    isloading ? (
                        <Skeleton width={'100%'} height={500} borderRadius={8} />
                    ) : (
                        <>
                            <div className='bg-slate-300 rounded-lg'>
                                <span className='text-center py-4 flex gap-1 justify-center items-center'>
                                    <h1 className='text-3xl font-normal'>Har qanday</h1>
                                    <h1 className='text-3xl font-normal text-blue-700'>izoh yoki savolingiz</h1>
                                </span>
                                <div className='flex justify-between overflow-hidden'>
                                    <div data-aos="zoom-in-down" className='py-10 px-10 flex items-center justify-between w-full'>
                                        <div className='w-full'>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Ismingizdi kiriting</h1>
                                                <input value={name} onChange={(e) => setname(e.target.value)} className='mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2' type="text" placeholder='Isimingiz' />
                                                <p className='text-red-500 text-sm'>{erors.name}</p>
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Familiyangizdi kiriting</h1>
                                                <input value={username} onChange={(e) => setusername(e.target.value)} className='mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2' type="text" placeholder='Familiyangiz' />
                                                <p className='text-red-500 text-sm'>{erors.username}</p>
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Emaillingizni kiriting</h1>
                                                <input value={email} onChange={(e) => setEmail(e.target.value)} className=' mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2' type="text" placeholder='Emaillingiz' />
                                                <p className='text-red-500 text-sm'>{eror.email}</p>
                                            </div>
                                            <div className='mb-2'>
                                                <h1 className='text-lg font-medium mb-2'>Izoh qoldirish</h1>
                                                <textarea value={izoh} onChange={(e) => setizoh(e.target.value)} className=' outline-none border border-gray-500 w-full rounded-lg py-2 px-2 sticky top-0' name="" id="" placeholder='Izoh yozing'></textarea>
                                                <p className='text-red-500 text-sm'>{erors.izoh}</p>
                                            </div>
                                            <div className='flex items-center gap-2 mb-3'>
                                                <input onChange={(e) => setmessign(e.target.checked)} type="checkbox" className='border cursor-pointer border-red-700 bg-black w-5 h-5' />
                                                <h2 className='text-gray-600'>Xabar yuborilsinmi</h2>
                                            </div>
                                            <div className='flex justify-center items-center'>
                                                <button className='py-2 px-7 text-[18px] rounded-lg bg-[#015bc1b0] transition-all duration-300 hover:bg-[#015bc1f0] text-white'>Junatish</button>
                                            </div>
                                        </div>
                                        <div data-aos="zoom-in-left" className='w-full h-full'>
                                            <iframe src="https://my.spline.design/genkubgreetingrobot-BEJT5t4bdIAhgacAXRzXgd9K/" frameborder="0" id="d-box" class="w-[500px] h-[500px] rounded-md"></iframe>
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
