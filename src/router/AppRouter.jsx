import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import PublicRoute from '../components/PublicRoute'
import AuthLayout from "../layout/AuthLayout"
import HomeLayout from '../layout/HomeLayout'
import ProtectedRoute from '../components/ProtectedRoute'
import Home from '../pages/Home'
import Product from '../pages/Product'
import User from '../pages/User'

const AppRouter = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<PublicRoute />,
      children:[
        {
          path:"/",
          element:<AuthLayout />
        }
      ]
    },
    {
      path:"/home",
      element:<ProtectedRoute />,
      children:[
        {
          path:'/home',
          element:<HomeLayout />,
          children:[
            {
              path:"home",
              element:<Home />
            },
            {
              path:"product",
              element:<Product />
            },
            {
              path:"user",
              element:<User />
            }
          ]
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default AppRouter

