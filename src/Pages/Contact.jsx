import React from 'react'
import "./Contact.css";
import bg2 from "../assets/bg-2.jpg";
import {FaPhoneAlt,FaEnvelope,FaGlobe} from "react-icons/fa";

export const Contact = () => {
  return (
    <>
    <div className="page" style={{backgroundImage:`url(${bg2})`}}>
      <div className="overlay">
        <h1>Contact Us</h1>
        <div className="contact-container">
          <div className="contact-item">
            <FaPhoneAlt className="contact-icon"/>
            <p>+91 9876543210</p>
          </div>
          <div className="contact-item">
            <FaEnvelope className="contact-icon"/>
            <p>contact@technova.com</p>
          </div>
          <div className="contact-item">
            <FaGlobe className="contact-icon"/>
            <p>www.technova.com</p>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
