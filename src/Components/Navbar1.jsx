import React from 'react'
import { Link } from 'react-router-dom';
import style from './Navbar1.module.css'
const Navbar1 = () => {
    const navlinks = {
        color: "black",
        textDecoration: "none"
    }
  return (
    <>
      <div>
        <ul className='style.nav'>
        <li><img src="./public\download-removebg-preview (5).png" alt="" /></li>
        <li><Link style={navlinks} to="/Store">Store</Link></li>
            <li><Link style={navlinks} to="/Mac">Mac</Link></li>
            <li><Link style={navlinks} to="/Ipad">iPad</Link></li>
            <li><Link style={navlinks} to="/Iphone">iPhone</Link></li>
            <li><Link style={navlinks} to="/Watch">Watch</Link></li>
            <li><Link style={navlinks} to="/Vison">Vison</Link></li>
            <li><Link style={navlinks} to="/AirPods">AirPods</Link></li>
            <li><Link style={navlinks} to="/TV&Home">TV&Home</Link></li>
            <li><Link style={navlinks} to="/Entertainment">Entertainment</Link></li>
            <li><Link style={navlinks} to="/Accessories">Accessories</Link></li>
            <li><Link style={navlinks} to="/Support">Support</Link></li>
            <li><Link style={navlinks} to="/login">Login</Link></li>
            <li><Link style={navlinks} to="/signup">Signup</Link></li>
            </ul>
      </div>
    </>
  )
}

export default Navbar1
