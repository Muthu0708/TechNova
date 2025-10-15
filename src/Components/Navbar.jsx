import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./Navbar.css";
import {FaBars,FaTimes} from "react-icons/fa";

export const Navbar = () => {
    const[isOpen,setIsOpen]=useState(false);
    const togglemenu=()=>{
        setIsOpen(!isOpen);
    }
  return (
    <div>
        <nav className="navbar">
            <h2 className="logo">TechNova</h2>
            <div className={`nav-links ${isOpen?"open":""}`}>
               <li><Link to="/" onClick={togglemenu}>Home</Link></li>
                <li><Link to="/services" onClick={togglemenu}>Services</Link></li>
                <li><Link to="/blog" onClick={togglemenu}>Blog</Link></li>
                <li><Link to="/contact" onClick={togglemenu}>Contact</Link></li>
            </div>
            <div className="menu-icon" onClick={togglemenu}>
                {isOpen?<FaTimes/>:<FaBars/>}
            </div>
        </nav>
    </div>
  )
}
