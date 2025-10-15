import React from 'react'
import bg1 from "../assets/bg-1.jpg";
import homeImg from "../assets/home.jpg";
import "./Home.css"

export const Home = () => {
  return (
    <>
    <div className="home-container" style={{backgroundImage:`url(${bg1})`}}>
        <div className="home-content">
            <h1>Welcome to TechNova!</h1>
            <p>TechNova is the nextv generation IT and tech solution company <br/>
            focused on innovation and quality.With a passionate team,we<br/>
            ensure the excellence and satisfication in every project.<br/>
            TechNova-Where your digital vision becomes reality.</p>
            <button className="home-btn">Get Started</button>
        </div>
        <div className="home-image">
            <img src={homeImg}></img>
        </div>
    </div>
    </>
  )
}
