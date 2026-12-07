import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Tools from './Tools'
import Login from './Login'
import Signup from './Signup'


const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App
