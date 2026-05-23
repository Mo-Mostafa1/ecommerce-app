import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Products from './components/Products/Products';
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Cart from './components/Cart/Cart'
import Brands from './components/Brands/Brands'
import UserContext from './Context/userContext'
import UserContextProvider from './Context/userContext'
import Notfound from './components/Notfound/Notfound'
import ProductDetails from './components/ProductDetails/ProductDetails'
import ProdectedRoutes from './components/ProdectedRoutes/ProdectedRoutes'
import { CartContext } from './Context/CartContext'
import CartContextProvider from './Context/CartContext'
import { Toaster } from 'react-hot-toast'
import ChackOut from './components/ChackOut/ChackOut'
import AllOrders from './components/AllOrders/AllOrders'


function App() {

 let paths = createBrowserRouter(
    [
      {
        path:'/',
        element:<Layout/>,
        children:[
          { index:true , element:<ProdectedRoutes><Products/></ProdectedRoutes> },
          { path:'products', element:<ProdectedRoutes><Products/></ProdectedRoutes> },
          { path:'cart' , element:<ProdectedRoutes><Cart/></ProdectedRoutes> },
          { path:'allorders' , element:<ProdectedRoutes><AllOrders/></ProdectedRoutes> },
          { path:'brands' , element:<ProdectedRoutes><Brands/></ProdectedRoutes> },
          { path:'chackout/:cartId' , element:<ProdectedRoutes><ChackOut/></ProdectedRoutes> },
          { path:'login' , element:<Login/> },
          { path:'register' , element:<Register/> },
          { path:'productDetails/:id' , element:<ProdectedRoutes><ProductDetails/></ProdectedRoutes> },
          { path:'*' , element:<Notfound/> }
        ]
      }
    ],
    {
      basename: '/ecommerce-app'  
    }
  );
  return (
    <>
    <CartContextProvider>
    <UserContextProvider>

     <RouterProvider router = {paths}></RouterProvider>
     <Toaster
  position="top-right"
  reverseOrder={false}
/>

     
    </UserContextProvider>
    </CartContextProvider>



    </>
  )
}

export default App
