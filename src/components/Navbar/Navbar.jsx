import React, { useState } from 'react'
import {assets} from '../../assets/assets/frontend_assets/assets'
import {Link} from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  const[menu,setMenu]=useState('home')
  return (
    <div className='navbar'>
      <img src={assets.logo} alt="app logo" className='logo'/>
      <ul className='nav-menu'>
        <Link to='/'><li className={menu==='home'?'active':''} onClick={()=>{
          setMenu('home')
        }}>Home</li></Link>
        <Link to='/menu'><li className={menu==='menu'?'active':''} onClick={()=>{setMenu('menu')}}>Menu</li></Link>
        <li className={menu==='mobile-app'?'active':''} onClick={()=>{setMenu('mobile-app')}}>Mobile-app</li>
        <li className={menu==='contact-us'?'active':''} onClick={()=>{setMenu('contact-us')}}>Contact us</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt='search-icon' className='search'/>
        <div className="navbar-search-icon">
          <img src={assets.basket_icon} alt='basket icon'/>
          <div className="dot"></div>
        </div>
        <button>Sign in</button>
      </div>
    </div>
    
  )
}

export default Navbar