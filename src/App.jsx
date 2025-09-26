import React from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home.jsx'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder.jsx'
import Cart from './Pages/Cart/Cart.jsx'
import Footer from './components/Footer/Footer.jsx'
import Menu from './components/Menu/Menu.jsx'
const App = () => {
  return (
  <>
    <div className='app'>
      <Navbar/>
      <Routes>
        <Route exact path='/' element={<Home/>}/>
        <Route exact path='/menu' element={<Menu/>}/>
        <Route exact path='/cart' element={<Cart/>}/>
        <Route exact path='/order' element={<PlaceOrder/>}/>
      </Routes>
    </div>
    <Footer/>
  </>
  )
}

export default App