import { X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Skeleton from 'react-loading-skeleton'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Buyurtmarasmiylashtirish({ isloading }) {
    const [raqam, setraqam] = useState('')
    const [carta, setcarta] = useState('')
    const [name, setname] = useState('')
    const { t } = useTranslation();
    const [username, setusername] = useState('')
    const [yosh, setyosh] = useState('')
    const [manzil, setmanzil] = useState('')
    const location = useLocation();
    const [cart, setCart] = useState([])
    const CreateBotLink = `7426593900:AAHVF3mnsr7MOVdA5wsfxOanYiDoo4D4aaI`
    const CreateBotCode = '7686509496'
    const title = location.state?.title || "";

    // location storedan savtdan olish usuli
    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart)
    }, [])
    const [submitted, setSubmitted] = useState(false);
    const { products, totalprice, discount, finalPrice } = location.state;
    const productTitles = products.map(item => `${item.title} (${item.count} dona)`).join('\n');

    console.log(products, totalprice, discount, finalPrice);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const info = {
            Name: name,
            Yosh: yosh,
            Username: username,
            Telefonraqam: raqam,
            Manzil: manzil,
            Carta: carta,
        }
        let text = `
          🛒 Buyurtmani sotuv bulimida utdi:
          
          👥 Foydalanuvchi Ismi Familiya: ${info.Name},
          
          👥 Foydalanuvchi Familiyasi: ${info.Username},

          🎂 Foydalanuvchi Yoshi: ${info.Yosh}
          
          📞 Foydalanuvchi Telefon raqami: ${info.Telefonraqam},
    
          🏠 Foydalanuvchi Manzili: ${info.Manzil}

          💳 Foydalanuvchi Carta raqami: ${info.Carta}

          🛒 Buyurtma nomi: ${productTitles}

          🔢 1 dona narxi ${totalprice} so'm

          🔢 Jami summa: ${discount} so'm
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

            // savatni bushatish agar botga malumotlar tug'ri borsa cartlar uchadi
            setCart([]);
            localStorage.removeItem("cart");
        } catch (error) {
            console.log("Sizda Xatolik bor", error);
        }
    }
    const subbit = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        if (name.length >= 3 && username.length >= 5 && /^\d{1,2}$/.test(yosh) && /^\d{9}$/.test(raqam) && manzil.length >= 3 && /^\d{16}$/.test(carta)) {
            await handleSubmit(e);
            setSubmitted(false);
            setname('')
            setyosh('')
            setraqam('')
            setmanzil('')
            setcarta('')
            setusername('')
            toast.success("Malumotlar qabul qilindi")
        } else {
            toast.error("Barcha maydonlarni tuldiring")
        }
    }
    return (
        <div className='flex justify-center items-center py-10 max-lx:py-24 max-md:py-28'>
            {
                isloading ? (
                    <Skeleton width="550px" height="630px" borderRadius="15px" />
                ) : (
                    <div className='py-3 px-4 shadow-lg border border-gray-100 bg-white dark:bg-gray-300 rounded-xl'>
                        <h1 className='text-2xl font-semibold mb-3'>{t("buyurtmanirasmiylashtiring")}</h1>
                        <form onSubmit={subbit}>
                            <span>
                                <p className='mb-2 text-sm'>{t("ismingiz")}:</p>
                                <input value={name} onChange={(e) => setname(e.target.value)} className={`w-full py-2 outline-none border border-gray-300 mb-6 px-2 rounded-lg text-lg`} type="text" placeholder={t("ism")} />
                            </span>
                            <span>
                                <p className='mb-2 text-sm'>{t("familiyangiz")}:</p>
                                <input value={username} onChange={(e) => setusername(e.target.value)} className={`w-full py-2 outline-none border border-gray-300 mb-6 px-2 rounded-lg text-lg`} type="text" placeholder={t("familiya")} />
                            </span>
                            <div className='flex gap-10 items-center mb-6 max-xxs:gap-3'>
                                <span>
                                    <p className='mb-2 text-sm'>{t("yoshingiz")}:</p>
                                    <input value={yosh} onChange={(e) => setyosh(e.target.value)} className='w-full py-2 px-2 outline-none border border-gray-300 rounded-lg text-lg' type="number" maxlength="2" placeholder={t("yosh")} />
                                </span>
                                <span>
                                    <p className='mb-2 text-sm'>{t("telefonraqam")}:</p>
                                    <div className={`flex items-center border gap-2 border-gray-300 bg-white rounded-lg py-2 px-2`}>+998<input value={raqam} onChange={(e) => setraqam(e.target.value)} className={`w-full outline-none  text-lg`} maxlength="9" type="text" placeholder='xx xxx xx xx' /></div>
                                </span>
                            </div>
                            <span>
                                <p className='mb-2 text-sm'>{t("tuliqmanzil")}:</p>
                                <input value={manzil} onChange={(e) => setmanzil(e.target.value)} className={`w-full py-2 px-2 outline-none border border-gray-300 mb-6 rounded-lg text-lg`} type="text" placeholder={t("manzil")} />
                            </span>
                            <span>
                                <p className='mb-2 text-sm'>{t("cartaraqami")}:</p>
                                <input value={carta} onChange={(e) => setcarta(e.target.value)} className='w-full py-2 px-2 outline-none border border-gray-300 rounded-lg text-lg mb-6' type="text" maxlength="16" placeholder='xxxx xxxx xxxx xxxx' />
                            </span>
                            <button className='w-full p-2 mb-2 cursor-pointer bg-[#2762EA] text-white rounded-lg'>{t("buyurtmaberish")}</button>
                        </form>
                    </div>
                )
            }
        </div>
    )
}