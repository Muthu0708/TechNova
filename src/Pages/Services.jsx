import React from 'react'
import "./Services.css";
import bg2 from "../assets/bg-2.jpg";
import {FaLaptopCode ,FaRobot,FaBrain,FaCloud,} from "react-icons/fa";

export const Services = () => {
  const services=[{icon:<FaLaptopCode/>,title:"Web Development",desc:"Building a modern,responsive and dynamics websites."},
    {icon:<FaRobot/>,title:"Artificial Intelligence",desc:"Delivering the intelligence automation nd AI solutions."},
    {icon:<FaBrain/>,title:"Machine Learning",desc:"Data-driven models for prediction and analysis"},
    {icon:<FaCloud/>,title:"Cloud Computing",desc:"Secure cloud infrastructure and migration services."},
    
  ]
  return (
    <>
    <div className="page" style={{backgroundImage:`url(${bg2})`}}>
      <div className="overlay">
        <h1>Our services</h1>
        <div className="services-container">
          {services.map((s,index)=>(
            <div className="service-card" key={index}>
              <div className="service-icon">{s.icon}</div>
            
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            </div>
          
          ))}
        </div>
      </div>
    </div>
    </>
  )
}
