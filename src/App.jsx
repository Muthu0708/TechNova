import React from 'react';
import {BrowserRouter,Router,Route, Routes} from 'react-router-dom';
import { Navbar } from './Components/Navbar';
import { Home } from './Pages/Home';
import { Services } from './Pages/Services';
import { Blog } from './Pages/Blog';
import { Contact } from './Pages/Contact';
import { Footer } from './Components/Footer';
import './App.css'

function App(){
  return(
    <BrowserRouter>
      <div className="app-container">
        <Navbar/>
        <main className="content">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="/blog" element={<Blog/>}/>
            <Route path="contact" element={<Contact/>}/>
          </Routes>
        </main>
        <Footer/>
      </div>
    
      </BrowserRouter>
  )
}
export default App;