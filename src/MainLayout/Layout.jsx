import React from 'react'
import Navbar from '../Components/ShardComponent/Navbar'
import Container from '../Components/Container'
import { Outlet } from 'react-router'
import Footer from '../Components/ShardComponent/Footer'

const Layout = () => {
  return (
<>
<div className='bg-gray-50'>
  <Navbar/>

    <Outlet></Outlet>

<Footer/>
</div>
</>
  )
}

export default Layout