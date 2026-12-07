import React from 'react'
import { Link } from "react-router-dom";
import './assets/Footer.css'
const Footer = () => {
  return (
    <>
     <footer className="footer">

            <div className="footer-container">

                {/* Brand Section */}
                <div className="footer-brand">

                    <h2>
                        CyberEye<span>360</span>
                    </h2>

                    <p>
                        Your digital security companion. Explore powerful
                        cybersecurity tools and strengthen your online safety.
                    </p>

                    <div className="footer-socials">
                        <Link to="#" aria-label="GitHub">
                            <i className="fa-brands fa-github"></i>
                        </Link>

                        <Link to="#" aria-label="LinkedIn">
                            <i className="fa-brands fa-linkedin-in"></i>
                        </Link>

                        <Link to="#" aria-label="Instagram">
                            <i className="fa-brands fa-instagram"></i>
                        </Link>
                    </div>

                </div>


                {/* Quick Links */}
                <div className="footer-links">

                    <h3>Quick Links</h3>

                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/tools">Cyber Tools</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>

                </div>


                {/* Cybersecurity Tools */}
                <div className="footer-links">

                    <h3>Cyber Tools</h3>

                    <ul>
                        <li><Link to="/tools/password-checker">Password Checker</Link></li>
                        <li><Link to="/tools/ip-lookup">IP Lookup</Link></li>
                        <li><Link to="/tools/url-scanner">URL Scanner</Link></li>
                        <li><Link to="/tools/hash-generator">Hash Generator</Link></li>
                    </ul>

                </div>


                {/* Resources */}
                <div className="footer-links">

                    <h3>Resources</h3>

                    <ul>
                        <li><Link to="/security-tips">Security Tips</Link></li>
                        <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link to="/terms">Terms & Conditions</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                    </ul>

                </div>

            </div>


            {/* Footer Bottom */}
            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} CyberEye360.
                    All rights reserved.
                </p>

                <p>
                    Built for a Safer Digital World.
                </p>

            </div>

        </footer>
    </>
  )
}

export default Footer
