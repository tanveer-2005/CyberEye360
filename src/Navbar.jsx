import React from 'react'
import { Link } from "react-router-dom";
import './assets/Navbar.css'

const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <div className="navbar-logo">
                    <h2>CyberEye360</h2>
                </div>

                <ul className="navbar-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to= "/about">About</Link></li>
                    <li><Link to= "/tools">Tools</Link></li>
                    <li><Link to= "/contact">Contact</Link></li>
                </ul>

                {/* Navbar Buttons */}
                <div className="navbar-buttons">

                    <Link to="/login" className="login-btn">
                        Login
                    </Link>

                    <Link to="/register" className="signup-btn">
                        Sign Up
                    </Link>

                </div>
            </nav>
        </>
    )
}

export default Navbar
