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
import Filtersmartpjone from './Filterpgs/Filtersmartphone/Filtersmartpjone';
import Filterkompyuter from './Filterpgs/Filterkompyuter/Filterkompyuter';
import Filtermaishiytexnika from './Filterpgs/Filtermaishiytexnika/Filtermaishiytexnika';
import Filternoutbooks from './Filterpgs/Filternoutbooks/Filternoutbooks';
import Filterplanshet from './Filterpgs/Filterplanshet/Filterplanshet';
import Filtertelevezor from './Filterpgs/Filtertelevezor/Filtertelevezor';
import Filtersmartwatch from './Filterpgs/Filtersmartwatch/Filtersmartwatch';
import Bollaruchun from './Filterpgs/Filtersmartwatch/smartpg/Bollaruchun';
import Tasmali from './Filterpgs/Filtersmartwatch/smartpg/Tasmali';
import Poco from './Filterpgs/Filtersmartphone/smartphones/Poco';
import Texnospark from './Filterpgs/Filtersmartphone/Smartphones/Texnospark';
import Samsung from './Filterpgs/Filtersmartphone/Smartphones/Samsung';
import Infinx from './Filterpgs/Filtersmartphone/Smartphones/Infinx';
import Redmi from './Filterpgs/Filtersmartphone/Smartphones/Redmi';
import Iphone from './Filterpgs/Filtersmartphone/Smartphones/Iphone';
import Realmi from './Filterpgs/Filtersmartphone/Smartphones/Realmi';
import Acer from './Filterpgs/Filterkompyuter/Kompyuterpg/Acer';
import Lenovo from './Filterpgs/Filterkompyuter/Kompyuterpg/Lenovo';
import Asus from './Filterpgs/Filterkompyuter/Kompyuterpg/Asus';
import Hp from './Filterpgs/Filterkompyuter/Kompyuterpg/Hp';
import Macbook from './Filterpgs/Filterkompyuter/Kompyuterpg/Macbook';
import Mahsulotuyaratish from './Navbar/Mahsulotuyaratish/Mahsulotuyaratish';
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
          element: <Smartfonlar api={Api} isloading={isloading} />
        },
        {
          path: '/quloqchinlar',
          element: <Quloqchinlar api={Api} isloading={isloading} />
        },
        {
          path: '/smart-watchlar',
          element: <Smartwatch api={Api} isloading={isloading} />
        },
        {
          path: '/ofis-ishlari-uchun',
          element: <Ofis api={Api} isloading={isloading} />
        },
        {
          path: '/kitoblar',
          element: <Kitoblar api={Api} isloading={isloading} />
        },
        {
          path: '/maishiy-texnikalar',
          element: <Texnika api={Api} isloading={isloading} />
        },
        {
          path: '/dukon',
          element: <Dukon isloading={isloading} />
        },
        {
          path: '/market-joylashgan-urni',
          element: <Map isloading={isloading} />
        },
        {
          path: '/savol-javob',
          element: <Savol isloading={isloading} />
        },
        {
          path: '/biz-haqimizda',
          element: <Bizhaqimizda isloading={isloading} />
        },
        {
          path: '/biz-bilan-boglanish',
          element: <Boglanish isloading={isloading} />
        },
        {
          path: '/card',
          element: <Savat isloading={isloading} />
        },
        {
          path: '/profil',
          element: <Profil isloading={isloading} />
        },
        {
          path: '/term',
          element: <Rasmiylashtirish isloading={isloading} />
        },
        {
          path: '/buyurtmani-rasmiylashtirish',
          element: <Buyurtmarasmiylashtirish isloading={isloading} />
        },
        {
          path: '/dashboard',
          element: <Dasgboard isloading={isloading} />
        },
        {
          element: <Comment isloading={isloading} />
        },
        {
          path: '/product/:title',
          element: <Companiyats isloading={isloading} />
        },
        {
          path: '/smartfons',
          element: <Filtersmartpjone isloading={isloading}/>
        },
        {
          path: '/kompyuters',
          element: <Filterkompyuter isloading={isloading}/>
        },
        {
          path: '/maishiy-texnika',
          element: <Filtermaishiytexnika isloading={isloading}/>
        },
        {
          path: '/noutbooks',
          element: <Filternoutbooks isloading={isloading}/>
        },
        {
          path: '/plashets',
          element: <Filterplanshet isloading={isloading}/>
        },
        {
          path: '/televezors',
          element: <Filtertelevezor isloading={isloading}/>
        },
        {
          path: '/smart-watchs',
          element: <Filtersmartwatch isloading={isloading}/>
        },
        {
          path: '/children-watch',
          element: <Bollaruchun isloading={isloading}/>
        },
        {
          path: '/tasmli-watchs',
          element: <Tasmali isloading={isloading}/>
        },
        {
          path: '/poco',
          element: <Poco isloading={isloading}/>
        },
        {
          path: '/tecno-spark',
          element: <Texnospark isloading={isloading}/>
        },
        {
          path: '/samsung',
          element: <Samsung isloading={isloading}/>
        },
        {
          path: '/infinx',
          element: <Infinx isloading={isloading}/>
        },
        {
          path: '/redmi',
          element: <Redmi isloading={isloading}/>
        },
        {
          path: '/realmi',
          element: <Realmi isloading={isloading}/>
        },
        {
          path: '/iphone',
          element: <Iphone isloading={isloading}/>
        },
        {
          path: '/acer',
          element: <Acer isloading={isloading}/>
        },
        {
          path: '/lenovo',
          element: <Lenovo isloading={isloading}/>
        },
        {
          path: '/asus',
          element: <Asus isloading={isloading}/>
        },
        {
          path: '/hp',
          element: <Hp isloading={isloading}/>
        },
        {
          path: '/macbook',
          element: <Macbook isloading={isloading}/>
        },
        {
          path: '/products-add',
          element: <Mahsulotuyaratish isloading={isloading}/>
        },
        {
          path: '*',
          element: <Notfound isloading={isloading} />
        }
      ]
    }
  ])
  return (
    <div className='container'>
      <RouterProvider router={reques} />
    </div>
  )
}

export default App