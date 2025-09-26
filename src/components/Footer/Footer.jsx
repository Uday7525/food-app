import React from 'react'
import { assets } from '../../assets/assets/frontend_assets/assets'
import './Footer.css'
const Footer = () => {
  return (
    <div id='footer' className='footer'>
        <div className='footer-content'>
            <div className="footer-content-left">
                <img slt='' src={assets.logo}/>
                <p>Tomato is the one of the best food delivery app over the india.</p>
                <div className='footer-social-icons'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>privacy policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+21-345-234-65</li>
                    <li>contact@tomamto.com</li>
                </ul>
            </div>
        </div>
        <hr/>
        <p className="footer-copyright">copyright 2024 @ Tomato.com - All rights Reserved</p>

    </div>
  )
}

export default Footer