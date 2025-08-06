import React from 'react'
import { Link } from 'react-router-dom'
import img from "../assets/logo.jpg"
import '../Styles/Navbar.css'
  export default function Navbar() {
  return (
    <nav className='navbar'>
        <div className='navbar-logo'>
            <img src={img} alt='we2.jpeg'/>
            <span className='brand-text'>Wemade</span>
        </div>
        <ul className='navbar-links'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/certificate">Certificate</Link></li>
            <li><Link to="/resume">Resume</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
        </ul>
    </nav>
  )
}