import React from 'react'
import Routing from './routing/Routing'
import { BrowserRouter } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
  return (
    <BrowserRouter>
    <Header/>
    <Routing/>
    <Footer/>
    </BrowserRouter>
  )
}

export default App