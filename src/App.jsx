import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'

// layout
import Navbar from './Navbar/Navbar'

// pages
import Home from './Home/Home'
import Mahsulotlar from './Mahsulotlar/Mahsulotlar'
import Saralanganlar from './Navbar/Saralanganlar/Saralanganlar'
import Smartfonlar from './Smartfonlar/Smartfonlar'
import Quloqchinlar from './Quloqchinlar/Quloqchinlar'
import Smartwatch from './Smartwatch/Smartwatch'
import Ofis from './Ofis/Ofis'
import Kitoblar from './Kitoblar/Kitoblar'
import Texnika from './Texnika/Texnika'
import Map from './Map/Map'
import Dukon from './Navbar/Dukon/Dukon'
import Savol from './Savol/Savol'
import Bizhaqimizda from './Navbar/Bizhaqimizda/Bizhaqimizda'
import Boglanish from './Navbar/Boglanish/Boglanish'
import Profil from './Navbar/Profil/Profil'
import Dasgboard from './Navbar/Dasgboard/Dasgboard'
import Rasmiylashtirish from './Navbar/Rasmiylashtirish/Rasmiylashtirish'
import Buyurtmarasmiylashtirish from './Navbar/Buyurtmanirasmiylashtirish/Buyurtmanirasmiylashtirish'
import Mahsulotuyaratish from './Navbar/Mahsulotuyaratish/Mahsulotuyaratish'

// components
import Companiyats from './Companiyats/Companiyats'
import Savat from './Companiyats/Savat/Savat'
import Notfound from './Notfound/Notfound'

// filters
import Filtersmartpjone from './Filterpgs/Filtersmartphone/Filtersmartpjone'
import Filterkompyuter from './Filterpgs/Filterkompyuter/Filterkompyuter'
import Filtermaishiytexnika from './Filterpgs/Filtermaishiytexnika/Filtermaishiytexnika'
import Filternoutbooks from './Filterpgs/Filternoutbooks/Filternoutbooks'
import Filterplanshet from './Filterpgs/Filterplanshet/Filterplanshet'
import Filtertelevezor from './Filterpgs/Filtertelevezor/Filtertelevezor'
import Filtersmartwatch from './Filterpgs/Filtersmartwatch/Filtersmartwatch'

// smartwatch sub pages (HAMMASI bitta — smartpg)
import Tasmali from './Filterpgs/Filtersmartwatch/smartpg/Tasmali'
import Bollaruchun from './Filterpgs/Filtersmartwatch/smartpg/Bollaruchun'

// smartphones
import Poco from './Filterpgs/Filtersmartphone/Smartphones/Poco'
import Texnospark from './Filterpgs/Filtersmartphone/Smartphones/Texnospark'
import Samsung from './Filterpgs/Filtersmartphone/Smartphones/Samsung'
import Infinx from './Filterpgs/Filtersmartphone/Smartphones/Infinx'
import Redmi from './Filterpgs/Filtersmartphone/Smartphones/Redmi'
import Iphone from './Filterpgs/Filtersmartphone/Smartphones/Iphone'
import Realmi from './Filterpgs/Filtersmartphone/Smartphones/Realmi'

// computers
import Acer from './Filterpgs/Filterkompyuter/Kompyuterpg/Acer'
import Lenovo from './Filterpgs/Filterkompyuter/Kompyuterpg/Lenovo'
import Asus from './Filterpgs/Filterkompyuter/Kompyuterpg/Asus'
import Hp from './Filterpgs/Filterkompyuter/Kompyuterpg/Hp'
import Macbook from './Filterpgs/Filterkompyuter/Kompyuterpg/Macbook'

// data
import Api from './Dates/DataJson'

// swiper css
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import Ipad from './Filterpgs/Filterplanshet/Planshets/Ipad'
import Elektronk from './Filterpgs/Filterplanshet/Planshets/Elektronk'
import Children from './Filterpgs/Filterplanshet/Planshets/Children'
import { Antenna } from 'lucide-react'
import Tunir from './Filterpgs/Filtertelevezor/Televezorpg/Tunir'
import Smarttv from './Filterpgs/Filtertelevezor/Televezorpg/Smarttv'
import Pulit from './Filterpgs/Filtertelevezor/Televezorpg/Pulit'
import Antina from './Filterpgs/Filtertelevezor/Televezorpg/Antina'
import Muzlatkich from './Filterpgs/Filtermaishiytexnika/Texnikapgs/Muzlatkich'
import Kirmoshina from './Filterpgs/Filtermaishiytexnika/Texnikapgs/Kirmoshina'
import Pech from './Filterpgs/Filtermaishiytexnika/Texnikapgs/Pech'
import Pechka from './Filterpgs/Filtermaishiytexnika/Texnikapgs/Pechka'
import Konitsonir from './Filterpgs/Filtermaishiytexnika/Texnikapgs/Konitsonir'

function App() {
  const [isloading, setloading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setloading(false), 2000)
    return () => clearTimeout(t)
  }, [])

  const router = createBrowserRouter([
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

        // filters
        { path: '/smartfons', element: <Filtersmartpjone isloading={isloading} /> },
        { path: '/kompyuters', element: <Filterkompyuter isloading={isloading} /> },
        { path: '/maishiy-texnika', element: <Filtermaishiytexnika isloading={isloading} /> },
        { path: '/noutbooks', element: <Filternoutbooks isloading={isloading} /> },
        { path: '/plashets', element: <Filterplanshet isloading={isloading} /> },
        { path: '/televezors', element: <Filtertelevezor isloading={isloading} /> },
        { path: '/smart-watchs', element: <Filtersmartwatch isloading={isloading} /> },

        // smartwatch sub
        { path: '/children-watch', element: <Bollaruchun isloading={isloading} /> },
        { path: '/tasmli-watchs', element: <Tasmali isloading={isloading} /> },

        // brands
        { path: '/poco', element: <Poco isloading={isloading} /> },
        { path: '/tecno-spark', element: <Texnospark isloading={isloading} /> },
        { path: '/samsung', element: <Samsung isloading={isloading} /> },
        { path: '/infinx', element: <Infinx isloading={isloading} /> },
        { path: '/redmi', element: <Redmi isloading={isloading} /> },
        { path: '/realmi', element: <Realmi isloading={isloading} /> },
        { path: '/iphone', element: <Iphone isloading={isloading} /> },

        // computers
        { path: '/acer', element: <Acer isloading={isloading} /> },
        { path: '/lenovo', element: <Lenovo isloading={isloading} /> },
        { path: '/asus', element: <Asus isloading={isloading} /> },
        { path: '/hp', element: <Hp isloading={isloading} /> },
        { path: '/macbook', element: <Macbook isloading={isloading} /> },
        { path: '/elektron-kitob', element: <Elektronk isloading={isloading} /> },
        { path: '/ipad', element: <Ipad isloading={isloading} /> },
        { path: '/bollar-uchun-planshetlar', element: <Children isloading={isloading} /> },
        { path: '/antena', element: <Antina isloading={isloading} /> },
        { path: '/tyunir', element: <Tunir isloading={isloading} /> },
        { path: '/smart-tv', element: <Smarttv isloading={isloading} /> },
        { path: '/plut', element: <Pulit isloading={isloading} /> },
        { path: '/muzlatkich', element: <Muzlatkich isloading={isloading} /> },
        { path: '/kirmoshina', element: <Kirmoshina isloading={isloading} /> },
        { path: '/pechlar', element: <Pech isloading={isloading} /> },
        { path: '/uyisitkich', element: <Pechka isloading={isloading} /> },
        { path: '/konitsonirlar', element: <Konitsonir isloading={isloading} /> },

        { path: '/products-add', element: <Mahsulotuyaratish isloading={isloading} /> },
        { path: '*', element: <Notfound isloading={isloading} /> }
      ]
    }
  ])
  return (
    <div className="container">
      <RouterProvider router={router} />
    </div>
  )
}
export default App