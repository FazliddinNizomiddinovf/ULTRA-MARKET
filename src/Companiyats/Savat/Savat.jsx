import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Skeleton from 'react-loading-skeleton';
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function Savat({ isloading }) {
  const [cart, setCart] = useState([])
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(false);
  const { t } = useTranslation();
  const handlepromocode = () => {
    if (promo === "ULTRA26") {
      setDiscount(totalPrice * 0.25)
      toast.success("Promo kod muvaffaqiyatli qo‘llandi!");
    } else {
      toast.error("Promo kod xato")
      setDiscount(0)
    }
  }

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, [localStorage.getItem("cart")]);

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };
  const totalPrice = cart.reduce((sum, item) => {
    if (!item.price) return sum;

    const numericPrice = Number(String(item.price).replace(/[^\d]/g, ""));

    return sum + (numericPrice * (item.count || 1));
  }, 0);
  const totalCount = cart.reduce((sum, item) => sum + (item.count || 1), 0);
  return (
    <div className='py-10 px-10 max-lx:py-20 max-mmd:mt-28 max-mmd:px-0'>
      {
        cart.length === 0 ? (
          <div className='flex justify-center items-center '>
            {
              isloading ? (
                <div>
                  <div className='flex justify-center items-center'>
                    <Skeleton className='mb-5' width={'350px'} height={350} borderRadius={15} />
                  </div>
                  <div className='flex justify-center items-center'>
                    <Skeleton className='mb-5' width={'500px'} height={40} borderRadius={8} />
                  </div>
                  <div className='flex justify-center items-center'>
                    <Skeleton className='mb-5' width={'200px'} height={45} borderRadius={8} />
                  </div>
                </div>
              ) : (
                <div>
                  <div className='flex justify-center items-center mb-7 max-md:w-full'>
                    <img className='w-[400px] max-md:w-[300px]' src="/savatnone.png" alt="" />
                  </div>
                  <h1 className='font-semibold mb-4 text-xl text-gray-600 text-center dark:text-white'>Sizning savatingizda xozircha mahsulotlar mavjud emas</h1>
                  <Link to={'/mahsulotlar'} className='flex justify-center items-center'><button className='py-2 px-4 rounded-lg bg-blue-600 text-white'>Mahsulot qushish</button></Link>
                </div>
              )
            }
          </div>
        ) : (
          <div>
            {
              isloading ? (
                <Skeleton className='mb-5' width={'215px'} height={35} borderRadius={8} />
              ) : (
                <h1 className='mb-6 text-xl font-bold dark:text-white'>{t("savatingizsoni")} {cart.length} {t("savatmalumot")}</h1>
              )
            }
            <div className='flex justify-between gap-8 items-start max-xl:block'>
              <div className='max-xl:mb-7'>
                {
                  isloading ? (
                    <div>
                      <Skeleton className='mb-3' width={'700px'} height={140} borderRadius={8} />
                      <Skeleton width={'700px'} height={140} borderRadius={8} />
                    </div>
                  ) : (
                    cart.map((item, index) => (
                      <div key={index} className='flex justify-between gap-8'>
                        <div className='w-full mb-2 flex items-center justify-between py-3 px-3 border border-gray-300 dark:border-[#31303D] rounded-lg'>
                          <div className='flex gap-8 items-center max-ms:block max-ms:items-start'>
                            <div className='w-[100px] h-[100px] max-ms:w-full max-ms:h-[320px] rounded-lg border border-gray-100 overflow-hidden flex justify-center items-center'>
                              <img className='w-full object-cover' src={item.img} alt="" />
                            </div>
                            <div className='flex justify-center'>
                              <div>
                                <h1 className='text-xl mb-2 font-semibold dark:text-white max-xxl:text-lg'>{item.title}</h1>
                                <p className='font-medium dark:text-[#2663EB]'>{item.price}</p>
                                <p className='text-gray-400'>{t("miqdori")}: {item.count}</p>
                              </div>
                              <div className='hidden max-ms:flex'>
                                <svg onClick={removeFromCart} className='w-7 cursor-pointer hover:fill-red-500 transition-all duration-300' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                              </div>
                            </div>
                          </div>
                          <div className='max-ms:hidden'>
                            <svg onClick={removeFromCart} className='w-7 cursor-pointer hover:fill-red-500  dark:fill-gray-400 dark:hover:fill-red-500 transition-all duration-300' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" /></svg>
                          </div>
                        </div>
                      </div>
                    ))
                  )
                }
              </div>
              {
                isloading ? (
                  <Skeleton width={'430px'} height={380} borderRadius={8} />
                ) : (
                  < div className='w-[480px] py-3 px-3 border border-gray-300 dark:border-[#31303D] rounded-lg max-xl:w-full'>
                    <h1 className='text-lg font-semibold mb-3 dark:text-white'>{t("sizningmalumotingiz")}</h1>
                    <span className='flex justify-between mb-3'>
                      <p className='text-gray-400 font-medium'>{t("miqdori")}: {totalCount}</p>
                      <p className='dark:text-white'>{totalPrice.toLocaleString('ru-RU')} {t("sum")}</p>
                    </span>
                    {discount ? (
                      <article className='flex justify-between mb-[10px] text-green-600 font-medium'>
                        <span>{t("chergirmalinarx")}:</span>
                        <span>{discount.toLocaleString('ru-RU')} {t("sum")}</span>
                      </article>
                    ) : (
                      ""
                    )}
                    <span className='flex gap-3 mb-3'>
                      <p className='text-[#015AC1] dark:text-[#0148ee]'>{t("uzbekistonbuylabyetkazibberamiz")}</p>
                      <svg className='w-5 fill-[#015AC1] dark:fill-[#0148ee]' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M32 160C32 124.7 60.7 96 96 96L384 96C419.3 96 448 124.7 448 160L448 192L498.7 192C515.7 192 532 198.7 544 210.7L589.3 256C601.3 268 608 284.3 608 301.3L608 448C608 483.3 579.3 512 544 512L540.7 512C530.3 548.9 496.3 576 456 576C415.7 576 381.8 548.9 371.3 512L268.7 512C258.3 548.9 224.3 576 184 576C143.7 576 109.8 548.9 99.3 512L96 512C60.7 512 32 483.3 32 448L32 160zM544 352L544 301.3L498.7 256L448 256L448 352L544 352zM224 488C224 465.9 206.1 448 184 448C161.9 448 144 465.9 144 488C144 510.1 161.9 528 184 528C206.1 528 224 510.1 224 488zM456 528C478.1 528 496 510.1 496 488C496 465.9 478.1 448 456 448C433.9 448 416 465.9 416 488C416 510.1 433.9 528 456 528z" /></svg>
                    </span>
                    <p className='flex gap-1 mb-3 dark:text-white'>{t("ultramarketda")} <p className='text-green-500'>25%</p> {t("chegirmagacha")}</p>
                    <div className='py-2 px-2 border rounded-lg mb-3 border-gray-300 dark:border-[#31303D]'>
                      <input value={promo} onChange={(e) => setPromo(e.target.value)} className='border w-full mb-3 rounded-md py-2 border-gray-400 outline-none px-2' type="text" placeholder={t("promocodnikiriting")} />
                      <button onClick={handlepromocode} className='w-full py-2 font-semibold text-[#015AC1] dark:bg-[#0148ee] dark:text-white rounded-md bg-[#DBE9FE] hover:bg-[#b1cefb] transition-all duration-200'>{t("promocodniqullash")}</button>
                    </div>
                    <div>
                      <Link to={'/buyurtmani-rasmiylashtirish'} state={{
                        products: cart,
                        totalprice: totalPrice,
                        discount: discount,
                        finalPrice: totalPrice - discount,
                      }}><button className='w-full py-2 rounded-lg bg-[#015AC1] text-white transition-all duration-200 dark:bg-[#001aff] dark:hover:bg-[#0140d4] hover:bg-[#015bc1eb]'>{t("buyurtmanirasmiylashtirish")}</button></Link>
                    </div>
                  </div>
                )
              }
            </div>
          </div>
        )
      }
    </div >
  )
}

