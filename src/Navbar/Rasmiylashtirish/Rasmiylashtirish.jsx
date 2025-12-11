import { X } from 'lucide-react'
import React, { useState } from 'react'
import Skeleton from 'react-loading-skeleton'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Rasmiylashtirish({ isloading }){
    const [raqam, setraqam] = useState('')
    const [carta, setcarta] = useState('')
    const [name, setname] = useState('')
    const [yosh, setyosh] = useState('')
    const [manzil, setmanzil] = useState('')
    const location = useLocation();
    const plus = location.state?.plus || 1;
    const price = Number(location.state?.price) || 0;
    const title = location.state?.title || "";
    const totalPrice = plus * price;
    const handleraqam = (e) => {
        const value = e.target.value.replace(/\D/g, "")
        if (value.length <= 9) {
            setraqam(value);
        }
    }
    const handlecarta = (e) => {
        const value = e.target.value.replace(/\D/g, "")
        if (value.length <= 16) {
            setcarta(value);
        }
    }
    const handleyosh = (e) => {
        const value = e.target.value.replace(/\D/g, "")
        if (value.length <= 2) {
            setyosh(value);
        }
    }
    const CreateBotLink = `7426593900:AAHVF3mnsr7MOVdA5wsfxOanYiDoo4D4aaI`
    const CreateBotCode = '7686509496'
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const info = {
            Name: name,
            Yosh: yosh,
            Telefonraqam: raqam,
            Manzil: manzil,
            Carta: carta,
        }
        let text = `
          🛒 Buyurtmani rasmiylashtirish bulimidan ruyhatdan utdi:
          
          👥 Foydalanuvchi Ism Familiya: ${info.Name},
          
          🎂 Foydalanuvchi Yoshi: ${info.Yosh}
          
          📞 Foydalanuvchi Telefon raqami: ${info.Telefonraqam},
    
          🏠 Foydalanuvchi Manzili: ${info.Manzil}

          💳 Foydalanuvchi Carta raqami: ${info.Carta}

          🛒 Buyurtma nomi: ${title}

          🔢 Mahsulot soni: ${plus}

          🔢 1 dona narxi ${price.toLocaleString()} so'm

          🔢 Jami summa: ${totalPrice.toLocaleString()} so'm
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
        if (name.length >= 3 && yosh.length >= 2 && raqam.length === 9 && manzil.length >= 3 && carta.length === 16) {
            await handleSubmit(e);
            setSubmitted(false);
            setname('')
            setyosh('')
            setraqam('')
            setmanzil('')
            setcarta('')
            toast.success("Malumotlar qabul qilindi")
        } else {
            toast.error("Barcha maydonlarni tuldiring")
        }
    }
        return (
            <div className='flex justify-center items-center py-10 max-lx:py-24 max-md:py-28'>
                {/* <div className="custom-toast flex items-center gap-3">
      <div className="icon-wrapper">
        <X size={18} />
      </div>
      <p className="text-gray-800 text-[16px] font-medium">Barcha maydonlarni tuldiring</p>
    </div> */}
                {
                    isloading ? (
                        <Skeleton width="550px" height="630px" borderRadius="15px" />
                    ) : (
                        <div className='py-3 px-4 shadow-lg border border-gray-100 rounded-xl'>
                            <h1 className='text-2xl font-semibold mb-3'>Muddatli tuvolovga xarid qilish</h1>
                            <form onSubmit={subbit}>
                                <span>
                                    <p className='mb-2 text-sm'>Tuliq ism familiya</p>
                                    <input value={name} onChange={(e) => setname(e.target.value)} className={`w-full py-2 outline-none border border-gray-300 mb-6 px-2 rounded-lg text-lg`} type="text" placeholder='Ism Familiya' />
                                </span>
                                <div className='flex gap-10 items-center mb-6 max-xxs:gap-3'>
                                    <span>
                                        <p className='mb-2 text-sm'>Yoshingiz</p>
                                        <input value={yosh} onChange={(e) => setyosh(e.target.value)} className='w-full py-2 px-2 outline-none border border-gray-300 rounded-lg text-lg' type="number" maxlength="2" placeholder='Yosh' />
                                    </span>
                                    <span>
                                        <p className='mb-2 text-sm'>Telefon raqam</p>
                                        <div className={`flex items-center border gap-2 border-gray-300 rounded-lg py-2 px-2`}>+998<input value={raqam} onChange={(e) => setraqam(e.target.value)} className={`w-full outline-none  text-lg`} maxlength="9" type="text" placeholder='xx xxx xx xx' /></div>
                                    </span>
                                </div>
                                <span>
                                    <p className='mb-2 text-sm'>Tuliq manzil</p>
                                    <input value={manzil} onChange={(e) => setmanzil(e.target.value)} className={`w-full py-2 px-2 outline-none border border-gray-300 mb-6 rounded-lg text-lg`} type="text" placeholder='Manzil' />
                                </span>
                                <span>
                                    <p className='mb-2 text-sm'>Tuliq ism familiyangiz</p>
                                    <input value={carta} onChange={(e) => setcarta(e.target.value)} className='w-full py-2 px-2 outline-none border border-gray-300 rounded-lg text-lg mb-6' type="text" maxlength="16" placeholder='xxxx xxxx xxxx xxxx' />
                                </span>
                                <div className='p-3 rounded-lg bg-[#E5E6EA] w-full mb-6'>
                                    <h1 className='font-semibold text-lg mb-2'>Mahsulot malumotlari:</h1>
                                    <span>
                                        <div className='flex gap-2 items-center'><h1 className='mb-1 font-semibold'>Mahsulot nomi:</h1><h1 className='text-sm'>{title}</h1></div>
                                        <div className='flex gap-2 items-center'><h1 className='mb-1 font-semibold'>1 dona narxi:</h1><h1 className='text-sm'>{price.toLocaleString()} so'm</h1></div>
                                        <div className='flex gap-2 items-center'><h1 className='font-semibold'>Jami summa:</h1><h1 className='text-sm'>{totalPrice.toLocaleString()} so'm</h1></div>
                                        <div className='flex gap-2 items-center'><h1 className='mb-1 font-semibold'>Donasi:</h1><h1>{plus}</h1></div>
                                    </span>
                                </div>
                                <button className='w-full p-2 mb-2 cursor-pointer bg-[#2762EA] text-white rounded-lg'>Muddatli tulovga xarid qilish</button>
                            </form>
                        </div>
                    )
                }
            </div>
        )
    }
