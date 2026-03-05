import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetails from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import ProtectedRoutes from './components/ProtectedRoutes';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      { index: true, element: <Home/> },
      { path: "product/:id", element: <ProductDetails/> },
      { path: "login", element: <Login/> },
      { path: "register", element: <Register/> },
      {
        path: "cart",
        element: (
          <ProtectedRoutes>
            <Cart/>
          </ProtectedRoutes>
        )
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoutes>
            <Checkout/> 
          </ProtectedRoutes>
        )
      }

    ]
  }
])
ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router}/>
)