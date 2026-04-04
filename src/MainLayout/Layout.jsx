import React from 'react'
import Navbar from '../Components/ShardComponent/Navbar'
import Container from '../Components/Container'
import { Outlet } from 'react-router'
import Footer from '../Components/ShardComponent/Footer'

const Layout = () => {
  return (
<>
<Navbar/>
<Container>
    <Outlet></Outlet>
</Container>
<Footer/>
</>
  )
}

export default Layout