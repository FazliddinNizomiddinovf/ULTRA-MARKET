import React, { useEffect, useState } from 'react'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { toast, ToastContainer } from 'react-toastify';
import AOS from "aos";
import "aos/dist/aos.css";

export default function Companit({ isloading }) {
    const [email, setEmail] = useState('')
    const [password, setpasword] = useState('')
    const [eror, seteror] = useState({ email: '', password: '' })
    const [name, setname] = useState('')
    const [username, setusername] = useState('')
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
        toast.error('Siz hali malumotlarni tuldirmadingiz')
        let newusername = { name: '', username: '', izoh: '' }
        if (name.length <= 3) newusername.name = (
            (<div className='flex gap-1 text-red-500'>
                <svg className='w-5 fill-red-500' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg>
                Ismingiz kamida 3 harfdan kam bulmasligi kerak
            </div>)
        )
        if (username.length <= 5) newusername.username = "Familiyangiz kamida 5 ta belgi bo‘lishi kerak."
        if (izoh.length <= 10) newusername.izoh = "Izohingiz kamida 10 ta belgi bo‘lishi kerak. Iltimos izohingizni yozing."
        if (password.length <= 6)
            seterors(newusername)


        let neweror = { email: '' }
        if (!regexEmail.test(email)) neweror.email = (
            <div className='flex gap-1 text-red-500'>
                <svg className='w-5 fill-red-500' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg>
                Emaillingizni oxirida @gmail.com qushing bulmasa xatolik beradi
            </div>
        )
        seteror(neweror)

        if (regexEmail.test(email) && name.length > 3 && username.length > 3 && izoh.length > 10) {
            await handleSubmit(e);
            seteror({ email: '' });
            seterors({ name: '', username: '', izoh: '' });
            setEmail('');
            setname('');
            setusername('');
            setizoh('');
            setSubmitted(false);
        } else {
            console.log('');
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
                            <div className='bg-slate-300 rounded-lg'>
                                <span data-aos="fade-right" className='text-center py-4 flex gap-1 justify-center items-center'>
                                    <h1 className='text-3xl font-normal'>Har qanday</h1>
                                    <h1 className='text-3xl font-normal text-blue-700'>izoh yoki savolingiz</h1>
                                </span>
                                <div className='flex justify-between overflow-hidden'>
                                    <div data-aos="fade-right" className='py-10 px-10 flex items-center justify-between w-full'>
                                        <div className='w-full'>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Ismingiz kiriting</h1>
                                                <input value={name} onChange={(e) => setname(e.target.value)} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${name === '' ? 'border border-gray-500' : name.length <= 3 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : name.trim() === '' ? 'border-red-500' : name.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder='Ismingiz' />
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Familiyangizni kiriting</h1>
                                                <input value={username} onChange={(e) => setusername(e.target.value)} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${username === '' ? 'border border-gray-500' : username.length <= 6 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : username.trim() === '' ? 'border-red-500' : username.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder='Familiyangizni' />
                                            </div>
                                            <div className='w-[100%] mb-7'>
                                                <h1 className='text-lg font-medium mb-2'>Emaillingizni kiriting</h1>
                                                <input value={email} onChange={(e) => {
                                                    const val = e.target.value;
                                                    setEmail(val);
                                                    if (!regexEmail.test(val)) {
                                                        seteror({ ...eror, email: "Email noto‘g‘ri!" });
                                                    } else {
                                                        seteror({ ...eror, email: "" });
                                                    }
                                                }} className={`mb-1 outline-none border border-gray-500 w-full rounded-lg py-2 px-2 ${email === '' ? 'border border-gray-500' : eror.email ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : email.trim() === '' ? 'border-red-500' : email.length <= 3 ? 'border-red-500' : 'border-green-500'}`} type="text" placeholder='Emaillingiz' />
                                            </div>
                                            <div className='mb-2'>
                                                <h1 className='text-lg font-medium mb-2'>Izoh qoldirish</h1>
                                                <textarea value={izoh} onChange={(e) => setizoh(e.target.value)} className={`outline-none border border-gray-500 w-full rounded-lg py-2 px-2 sticky top-0 ${izoh === '' ? 'border border-gray-500' : izoh.length <= 15 ? 'border border-red-500' : 'border border-green-500'} ${!submitted ? 'border-gray-500' : email.trim() === '' ? 'border-red-500' : email.length <= 3 ? 'border-red-500' : 'border-green-500'}`} name="" id="" placeholder='Izoh yozing'></textarea>
                                            </div>
                                            <div className='flex justify-center items-center'>
                                                <button className='py-2 px-7 text-[18px] rounded-lg bg-[#015bc1b0] transition-all duration-300 hover:bg-[#015bc1f0] text-white'>Junatish</button>
                                            </div>
                                        </div>
                                        <div data-aos="fade-left" className='w-full h-full'>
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
