import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router'

const Homelayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>


    </div>
  )
}

export default Homelayout