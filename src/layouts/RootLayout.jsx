import React from 'react'
import { Outlet } from 'react-router-dom'
import Topbar from '../components/Topbar'
import Header from '../components/Header'
import Footer from '../components/Footer'
function RootLayout() {
  return (
    <>
      <Topbar />
      <Header />
     <main className='min-h-screen'>
        <Outlet />
    </main>
      <Footer />
    </>
  )
}

export default RootLayout