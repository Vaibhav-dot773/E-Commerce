import React from 'react';
import './Footer.css'

import Footer_logo from'../../Assets/logo_big.png'
import instagram_icon from '../../Assets/instagram_icon.png'
import pintester_icon from '../../Assets/pintester_icon.png'
import whatsapp_icon from '../../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='Footer'>
      <div className="Footer-logo">
        <img src={Footer_logo} alt="" />
        <p>SHOPPER</p>
      </div>
     < ul className="Footer-links">
    <li>Company</li>
    <li>Products</li>
    <li>Offices</li>
    <li>About</li>
    <li>Contacts</li>
     </ul>
     <div className="Footer-social-icon">
        <div className="Footer-icons-container">
            <img src={instagram_icon} alt="Instagram" />

    </div>
     
        <div className="Footer-icons-container">
            <img src={pintester_icon} alt="Pintester" />

    </div>
           <div className="Footer-icons-container">
             <img src={whatsapp_icon} alt="Whatsapp" />

    </div>
    </div>
    <div className="Footer-copyright">
       <hr />
       <p>Copyright @ 2025 - All Right Reserved</p>
    </div>
    </div>
  );
};

export default Footer;