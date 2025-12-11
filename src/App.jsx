import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar/Navbar'
import Home from './Home/Home'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Mahsulotlar from './Mahsulotlar/Mahsulotlar';
import Saralanganlar from './Navbar/Saralanganlar/Saralanganlar';
import Api from './Dates/DataJson'
import { useEffect, useState } from 'react';
import Notfound from './Notfound/Notfound';
import Smartfonlar from './Smartfonlar/Smartfonlar';
import Quloqchinlar from './Quloqchinlar/Quloqchinlar';
import Smartwatch from './Smartwatch/Smartwatch';
import Ofis from './Ofis/Ofis';
import Kitoblar from './Kitoblar/Kitoblar';
import Texnika from './Texnika/Texnika';
import Map from './Map/Map';
import Dukon from './Navbar/Dukon/Dukon';
import Savol from './Savol/Savol';
import Bizhaqimizda from './Navbar/Bizhaqimizda/Bizhaqimizda';
import Boglanish from './Navbar/Boglanish/Boglanish';
import Companiyats from './Companiyats/Companiyats';
import Profil from './Navbar/Profil/Profil';
import Savat from './Companiyats/Savat/Savat';
import Dasgboard from './Navbar/Dasgboard/Dasgboard';
import Rasmiylashtirish from './Navbar/Rasmiylashtirish/Rasmiylashtirish';
import Buyurtmarasmiylashtirish from './Navbar/Buyurtmanirasmiylashtirish/Buyurtmanirasmiylashtirish';
function App() {
  const [isloading, setloading] = useState(true)
  useEffect(() => {
    setTimeout(() => {
      setloading(false)
    }, 2000);
  }, [])
  const reques = createBrowserRouter([
    {
      path: '/',
      element: <Navbar isloading={isloading} />,
      children: [
        {
          path: '/',
          element: <Home isloading={isloading} />
        },
        {
          path: '/mahsulotlar',
          element: <Mahsulotlar isloading={isloading} />
        },
        {
          path: '/saralangan',
          element: <Saralanganlar api={Api} isloading={isloading} />
        },
        {
          path: '/smartfonlar',
          element: <Smartfonlar api={Api} isloading={isloading}/>
        },
        {
          path: '/quloqchinlar',
          element: <Quloqchinlar api={Api} isloading={isloading}/>
        },
        {
          path: '/smart-watchlar',
          element: <Smartwatch api={Api} isloading={isloading}/>
        },
        {
          path: '/ofis-ishlari-uchun',
          element: <Ofis api={Api} isloading={isloading}/>
        },
        {
          path: '/kitoblar',
          element: <Kitoblar api={Api} isloading={isloading}/>
        },
        {
          path: '/maishiy-texnikalar',
          element: <Texnika api={Api} isloading={isloading}/>
        },
        {
          path: '/dukon',
          element: <Dukon isloading={isloading}/>
        },
        {
          path: '/market-joylashgan-urni',
          element: <Map isloading={isloading}/>
        },
        {
          path: '/savol-javob',
          element: <Savol isloading={isloading}/>
        },
        {
          path: '/biz-haqimizda',
          element: <Bizhaqimizda isloading={isloading}/>
        },
        {
          path: '/biz-bilan-boglanish',
          element: <Boglanish isloading={isloading}/>
        },
        {
          path: '/card',
          element: <Savat isloading={isloading}/>
        },
        {
          path: '/profil',
          element: <Profil isloading={isloading}/>
        },
        {
          path: '/term',
          element: <Rasmiylashtirish isloading={isloading}/>
        },
        {
          path: '/buyurtmani-rasmiylashtirish',
          element: <Buyurtmarasmiylashtirish isloading={isloading}/>
        },
        {
          path: '/dashboard',
          element: <Dasgboard isloading={isloading}/>
        },
        {
          element: <Comment isloading={isloading}/>
        },
        {
         path: '/product/:title',
          element: <Companiyats isloading={isloading}/>
        }, 
        {
          path: '*',
          element: <Notfound isloading={isloading}/>
        }
      ]
    }
  ])
  return (
    <div className='container'>
      <RouterProvider router={reques}/>
    </div>
  )
}

export default App