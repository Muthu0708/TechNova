import React from 'react'
import "./Blog.css";
import blog1 from "../assets/blog-1.jpg";
import blog2 from "../assets/blog-2.png";
import blog3 from "../assets/blog-3.jpg";
import bg2 from "../assets/bg-2.jpg";

export const Blog = () => {
  const blogs=[{img:blog1,title:"Cloud computing in web development",desc:"Explore the latest technologies bshaping the web"},
    {img:blog2,title:"Digital marketing Strategies" ,desc:"Boost your brand with smart online campaigns"},
    {img:blog3,title:"Web Development",desc:"Web development to create a responsive user interface."}
  ]
  return (
    <>
    <div className="page" style={{backgroundImage:`url(${bg2})`}}>
      <div className="overlay">
        <h1>Our Blog</h1>
      <div className="blog-container">
        {blogs.map((b,index)=>(
          <div className="blog-card" key={index}>
            <img src={b.img} alt={b.title}/>
            <h3>{b.title}</h3>
            <p>{b.desc}</p>
            </div>
        ))}
      </div>
    </div>
    </div>
    </>
  )
}
