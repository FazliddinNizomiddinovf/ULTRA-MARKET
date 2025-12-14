// src/App.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar/Navbar.jsx';
import Home from './Home/Home.jsx';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Mahsulotlar from './Mahsulotlar/Mahsulotlar.jsx';
import Saralanganlar from './Navbar/Saralanganlar/Saralanganlar.jsx';
import Api from './Dates/DataJson.js';
import { useEffect, useState } from 'react';
import Notfound from './Notfound/Notfound.jsx';
import Smartfonlar from './Smartfonlar/Smartfonlar.jsx';
import Quloqchinlar from './Quloqchinlar/Quloqchinlar.jsx';
import Smartwatch from './Smartwatch/Smartwatch.jsx';
import Ofis from './Ofis/Ofis.jsx';
import Kitoblar from './Kitoblar/Kitoblar.jsx';
import Texnika from './Texnika/Texnika.jsx';
import Map from './Map/Map.jsx';
import Dukon from './Navbar/Dukon/Dukon.jsx';
import Savol from './Savol/Savol.jsx';
import Bizhaqimizda from './Navbar/Bizhaqimizda/Bizhaqimizda.jsx';
import Boglanish from './Navbar/Boglanish/Boglanish.jsx';
import Companiyats from './Companiyats/Companiyats.jsx';
import Profil from './Navbar/Profil/Profil.jsx';
import Savat from './Companiyats/Savat/Savat.jsx';
import Dasgboard from './Navbar/Dasgboard/Dasgboard.jsx';
import Rasmiylashtirish from './Navbar/Rasmiylashtirish/Rasmiylashtirish.jsx';
import Buyurtmarasmiylashtirish from './Navbar/Buyurtmanirasmiylashtirish/Buyurtmanirasmiylashtirish.jsx';
import Filtersmartpjone from './Filterpgs/Filtersmartphone/Filtersmartpjone.jsx';
import Filterkompyuter from './Filterpgs/Filterkompyuter/Filterkompyuter.jsx';
import Filtermaishiytexnika from './Filterpgs/Filtermaishiytexnika/Filtermaishiytexnika.jsx';
import Filternoutbooks from './Filterpgs/Filternoutbooks/Filternoutbooks.jsx';
import Filterplanshet from './Filterpgs/Filterplanshet/Filterplanshet.jsx';
import Filtertelevezor from './Filterpgs/Filtertelevezor/Filtertelevezor.jsx';
import Filtersmartwatch from './Filterpgs/Filtersmartwatch/Filtersmartwatch.jsx';
import Tasmali from './Filterpgs/Filtersmartwatch/Smartpg/Tasmali.jsx';
import Bollaruchun from './Filterpgs/Filtersmartwatch/Smartpg/Bollaruchun.jsx';
import Poco from './Filterpgs/Filtersmartphone/Smartphones/Poco.jsx';
import Texnospark from './Filterpgs/Filtersmartphone/Smartphones/Texnospark.jsx';
import Samsung from './Filterpgs/Filtersmartphone/Smartphones/Samsung.jsx';
import Infinx from './Filterpgs/Filtersmartphone/Smartphones/Infinx.jsx';
import Redmi from './Filterpgs/Filtersmartphone/Smartphones/Redmi.jsx';
import Iphone from './Filterpgs/Filtersmartphone/Smartphones/Iphone.jsx';
import Realmi from './Filterpgs/Filtersmartphone/Smartphones/Realmi.jsx';
import Acer from './Filterpgs/Filterkompyuter/Kompyuterpg/Acer.jsx';
import Lenovo from './Filterpgs/Filterkompyuter/Kompyuterpg/Lenovo.jsx';
import Asus from './Filterpgs/Filterkompyuter/Kompyuterpg/Asus.jsx';
import Hp from './Filterpgs/Filterkompyuter/Kompyuterpg/Hp.jsx';
import Macbook from './Filterpgs/Filterkompyuter/Kompyuterpg/Macbook.jsx';
import Mahsulotuyaratish from './Navbar/Mahsulotuyaratish/Mahsulotuyaratish.jsx';

function App() {
  const [isloading, setloading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setloading(false);
    }, 2000);
  }, []);

  const reques = createBrowserRouter([
    {
      path: '/',
      element: <Navbar isloading={isloading} />,
      children: [
        { path: '/', element: <Home isloading={isloading} /> },
        { path: '/mahsulotlar', element: <Mahsulotlar isloading={isloading} /> },
        { path: '/saralangan', element: <Saralanganlar api={Api} isloading={isloading} /> },
        { path: '/smartfonlar', element: <Smartfonlar api={Api} isloading={isloading} /> },
        { path: '/quloqchinlar', element: <Quloqchinlar api={Api} isloading={isloading} /> },
        { path: '/smart-watchlar', element: <Smartwatch api={Api} isloading={isloading} /> },
        { path: '/ofis-ishlari-uchun', element: <Ofis api={Api} isloading={isloading} /> },
        { path: '/kitoblar', element: <Kitoblar api={Api} isloading={isloading} /> },
        { path: '/maishiy-texnikalar', element: <Texnika api={Api} isloading={isloading} /> },
        { path: '/dukon', element: <Dukon isloading={isloading} /> },
        { path: '/market-joylashgan-urni', element: <Map isloading={isloading} /> },
        { path: '/savol-javob', element: <Savol isloading={isloading} /> },
        { path: '/biz-haqimizda', element: <Bizhaqimizda isloading={isloading} /> },
        { path: '/biz-bilan-boglanish', element: <Boglanish isloading={isloading} /> },
        { path: '/card', element: <Savat isloading={isloading} /> },
        { path: '/profil', element: <Profil isloading={isloading} /> },
        { path: '/term', element: <Rasmiylashtirish isloading={isloading} /> },
        { path: '/buyurtmani-rasmiylashtirish', element: <Buyurtmarasmiylashtirish isloading={isloading} /> },
        { path: '/dashboard', element: <Dasgboard isloading={isloading} /> },
        { path: '/product/:title', element: <Companiyats isloading={isloading} /> },
        { path: '/smartfons', element: <Filtersmartpjone isloading={isloading} /> },
        { path: '/kompyuters', element: <Filterkompyuter isloading={isloading} /> },
        { path: '/maishiy-texnika', element: <Filtermaishiytexnika isloading={isloading} /> },
        { path: '/noutbooks', element: <Filternoutbooks isloading={isloading} /> },
        { path: '/plashets', element: <Filterplanshet isloading={isloading} /> },
        { path: '/televezors', element: <Filtertelevezor isloading={isloading} /> },
        { path: '/smart-watchs', element: <Filtersmartwatch isloading={isloading} /> },
        { path: '/children-watch', element: <Bollaruchun isloading={isloading} /> },
        { path: '/tasmli-watchs', element: <Tasmali isloading={isloading} /> },
        { path: '/poco', element: <Poco isloading={isloading} /> },
        { path: '/tecno-spark', element: <Texnospark isloading={isloading} /> },
        { path: '/samsung', element: <Samsung isloading={isloading} /> },
        { path: '/infinx', element: <Infinx isloading={isloading} /> },
        { path: '/redmi', element: <Redmi isloading={isloading} /> },
        { path: '/realmi', element: <Realmi isloading={isloading} /> },
        { path: '/iphone', element: <Iphone isloading={isloading} /> },
        { path: '/acer', element: <Acer isloading={isloading} /> },
        { path: '/lenovo', element: <Lenovo isloading={isloading} /> },
        { path: '/asus', element: <Asus isloading={isloading} /> },
        { path: '/hp', element: <Hp isloading={isloading} /> },
        { path: '/macbook', element: <Macbook isloading={isloading} /> },
        { path: '/products-add', element: <Mahsulotuyaratish isloading={isloading} /> },
        { path: '*', element: <Notfound isloading={isloading} /> }
      ]
    }
  ]);

  return (
    <div className="container">
      <RouterProvider router={reques} />
    </div>
  );
}

export default App;
