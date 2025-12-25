import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Authlayout from '../layout/Authlayout';
import Homelayout from '../layout/Homelayout';
import Product from '../pages/Product';
import Users from '../pages/Users';

const AppRouter = () => {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <Authlayout/> ,
  },
  {
    path :"/home",
    element : <Homelayout/>,
    children : [
        {
          path:"",
          element:<Product/>
        },
        {
          path:"users",
          element:<Users/>
        }
    ]
  }
 
]);

  return <RouterProvider router={router}/>;
}

export default AppRouter
