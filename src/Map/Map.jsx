import { useTranslation } from 'react-i18next';
import Skeleton from 'react-loading-skeleton'

export default function Map({ isloading }) {
    const { t } = useTranslation();
    return (
        <div className='py-10 px-10 max-lx:py-20 max-mmd:py-24 max-mmd:px-0'>
            {
                isloading ? (
                    <div>
                        <div className='flex justify-center items-center text-center'><Skeleton width={200} height={35} className='mb-5' borderRadius={5} /></div>
                        <Skeleton width={'100%'} height={600} borderRadius={12} />
                    </div>
                ) : (
                    <div>
                        <h1 className='mb-5 text-2xl font-semibold text-center text-black dark:text-white'>{t("bizningmanzil")}</h1>
                        <iframe className='w-full h-[600px] max-md:h-[400px] rounded-xl' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3095.511705081073!2d66.89108047566408!3d39.117585771677966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4cbb686357ed39%3A0xfd13d5677a926088!2sIqtidor%20IT%20Academy!5e0!3m2!1suz!2s!4v1764176496078!5m2!1suz!2s" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                )
            }
        </div>
    )
}
