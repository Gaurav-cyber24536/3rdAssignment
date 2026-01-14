import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import CartPage from '../pages/CartPage'
import Cards from '../components/Cards'

const Routing = () => {
  return (
        <Routes>
            <Route path='/' element={<LandingPage/>}/>
            <Route path='/cartPage' element={<CartPage/>}/>
            <Route path='/cards' element={<Cards/>}/>
        </Routes>
  )
}

export default Routing