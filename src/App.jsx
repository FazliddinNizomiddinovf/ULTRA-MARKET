import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar/Navbar'
import Home from './Home/Home'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Mahsulotlar from './Mahsulotlar/Mahsulotlar';

function App() {
  const reques = createBrowserRouter([
    {
      path: '/',
      element: <Navbar />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/mahsulotlar',
          element: <Mahsulotlar/>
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
