import React from 'react'
import { useState } from "react";
import { Link } from "react-router-dom";
import './assets/Home.css'
const Home = () => {
    const [activeFaq, setActiveFaq] = useState(null);

    const tools = [
        {
            icon: "🔐",
            title: "Password Checker",
            description: "Analyze password strength and get suggestions to create stronger and more secure passwords.",
            path: "/tools/password-checker"
        },
        {
            icon: "🌐",
            title: "IP Address Lookup",
            description: "Explore available IP address information and understand network-related details.",
            path: "/tools/ip-lookup"
        },
        {
            icon: "🔎",
            title: "URL Scanner",
            description: "Examine URLs for suspicious patterns and identify potential security concerns.",
            path: "/tools/url-scanner"
        },
        {
            icon: "🛡️",
            title: "Hash Generator",
            description: "Generate cryptographic hashes using popular hashing algorithms.",
            path: "/tools/hash-generator"
        },
        {
            icon: "📁",
            title: "File Hash Checker",
            description: "Generate and compare file hashes to help verify file integrity.",
            path: "/tools/file-hash-checker"
        },
        {
            icon: "🎣",
            title: "Phishing Awareness",
            description: "Learn to recognize suspicious messages, links and common phishing indicators.",
            path: "/tools/phishing-awareness"
        }
    ];

    const features = [
        {
            icon: "🔒",
            title: "Security Focused",
            description: "Explore tools and resources designed to improve your digital security awareness."
        },
        {
            icon: "⚡",
            title: "Quick & Simple",
            description: "Use a simple interface to access cybersecurity utilities without unnecessary complexity."
        },
        {
            icon: "🖥️",
            title: "All-in-One Platform",
            description: "Access multiple cybersecurity tools and educational resources in one place."
        },
        {
            icon: "👤",
            title: "User Friendly",
            description: "Designed for students, beginners and users interested in cybersecurity."
        }
    ];

    const faqs = [
        {
            question: "What is CyberEye360?",
            answer: "CyberEye360 is a cybersecurity platform that provides useful security tools and educational resources to help users understand and improve their digital security."
        },
        {
            question: "Are the cybersecurity tools free to use?",
            answer: "The frontend platform is designed to provide easy access to its available cybersecurity utilities. Tool availability depends on the functionality implemented."
        },
        {
            question: "How can I check my password strength?",
            answer: "Open the Password Checker tool and enter a sample password to view its strength assessment and security suggestions. Avoid entering your actual passwords."
        },
        {
            question: "Can I check suspicious URLs?",
            answer: "The URL Scanner interface allows you to enter a URL and examine supported security indicators. A live threat database is not included in the current frontend."
        },
        {
            question: "Is CyberEye360 suitable for beginners?",
            answer: "Yes. The platform is designed with a simple interface so that students, beginners and general users can explore cybersecurity concepts."
        }
    ];

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };
  return (
    <>
 <main className="home-page">

            {/* ================= HERO SECTION ================= */}

            <section className="hero-section">

                <div className="hero-container">

                    <div className="hero-content">

                        <span className="hero-badge">
                            <span className="badge-dot"></span>
                            Your Digital Security Companion
                        </span>

                        <h1>
                            Secure Your Digital World With
                            <span> CyberEye360</span>
                        </h1>

                        <p>
                            Explore smart cybersecurity tools and resources
                            designed to help you understand online threats,
                            strengthen your security and stay protected
                            in the digital world.
                        </p>

                        <div className="hero-buttons">

                            <Link to="/tools" className="primary-btn">
                                Explore Tools <span>→</span>
                            </Link>

                            <Link to="/about" className="secondary-btn">
                                Learn More
                            </Link>

                        </div>

                        <div className="hero-trust">

                            <div className="trust-icon">✓</div>

                            <span>
                                Simple Tools. Smarter Security. Better Awareness.
                            </span>

                        </div>

                    </div>


                    {/* Hero Illustration */}

                    <div className="hero-visual">

                        <div className="visual-circle circle-one"></div>
                        <div className="visual-circle circle-two"></div>

                        <div className="security-card">

                            <div className="security-card-top">
                                <span>CYBER SECURITY</span>
                                <span className="online-status">
                                    ● Active
                                </span>
                            </div>

                            <div className="main-shield">
                                <div className="shield-shape">
                                    <span>✓</span>
                                </div>
                            </div>

                            <h3>Digital Protection</h3>

                            <p>
                                Stay aware. Stay protected.
                            </p>

                            <div className="security-progress">
                                <div></div>
                            </div>

                            <div className="security-card-footer">
                                <span>Security Awareness</span>
                                <span>360°</span>
                            </div>

                        </div>

                        <div className="floating-card floating-top">
                            <span className="floating-icon">🔐</span>
                            <div>
                                <strong>Password Security</strong>
                                <small>Protect your accounts</small>
                            </div>
                        </div>

                        <div className="floating-card floating-bottom">
                            <span className="floating-icon">🛡️</span>
                            <div>
                                <strong>Stay Protected</strong>
                                <small>Explore security tools</small>
                            </div>
                        </div>

                    </div>

                </div>

            </section>


            {/* ================= PLATFORM OVERVIEW ================= */}

            <section className="overview-section">

                <div className="section-container">

                    <div className="section-heading">

                        <span className="section-tag">
                            ABOUT OUR PLATFORM
                        </span>

                        <h2>
                            One Platform. Multiple
                            <span> Security Solutions.</span>
                        </h2>

                        <p>
                            CyberEye360 brings useful cybersecurity utilities
                            and awareness resources together in one convenient
                            platform.
                        </p>

                    </div>


                    <div className="overview-content">

                        <div className="overview-card">

                            <div className="overview-icon">🎯</div>

                            <h3>Our Mission</h3>

                            <p>
                                To make cybersecurity tools and knowledge
                                accessible through a simple and user-friendly
                                platform.
                            </p>

                        </div>

                        <div className="overview-card featured-overview">

                            <div className="overview-icon">💡</div>

                            <h3>Our Vision</h3>

                            <p>
                                To encourage safer digital practices by
                                helping users understand common online
                                security risks.
                            </p>

                        </div>

                        <div className="overview-card">

                            <div className="overview-icon">🌍</div>

                            <h3>Our Approach</h3>

                            <p>
                                Combine practical cybersecurity utilities
                                with simple explanations and educational
                                resources.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= CYBER TOOLS ================= */}

            <section className="tools-section" id="tools">

                <div className="section-container">

                    <div className="section-heading">

                        <span className="section-tag">
                            OUR CYBER TOOLS
                        </span>

                        <h2>
                            Explore Our
                            <span> Security Tools</span>
                        </h2>

                        <p>
                            Discover useful cybersecurity utilities
                            designed to help you analyze, understand
                            and improve your digital security.
                        </p>

                    </div>


                    <div className="tools-grid">

                        {tools.map((tool, index) => (

                            <div className="tool-card" key={index}>

                                <div className="tool-icon">
                                    {tool.icon}
                                </div>

                                <h3>{tool.title}</h3>

                                <p>{tool.description}</p>

                                <Link
                                    to={tool.path}
                                    className="tool-link"
                                >
                                    Explore Tool <span>→</span>
                                </Link>

                            </div>

                        ))}

                    </div>


                    <div className="tools-bottom">

                        <Link to="/tools" className="primary-btn">
                            View All Tools <span>→</span>
                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= WHY CHOOSE US ================= */}

            <section className="features-section">

                <div className="section-container">

                    <div className="section-heading">

                        <span className="section-tag">
                            WHY CYBEREYE360
                        </span>

                        <h2>
                            Why Choose
                            <span> CyberEye360?</span>
                        </h2>

                        <p>
                            A simple approach to exploring cybersecurity
                            tools, understanding digital risks and
                            improving security awareness.
                        </p>

                    </div>


                    <div className="features-grid">

                        {features.map((feature, index) => (

                            <div className="feature-card" key={index}>

                                <div className="feature-icon">
                                    {feature.icon}
                                </div>

                                <h3>{feature.title}</h3>

                                <p>{feature.description}</p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= HOW IT WORKS ================= */}

            <section className="how-section">

                <div className="section-container">

                    <div className="section-heading">

                        <span className="section-tag">
                            GET STARTED
                        </span>

                        <h2>
                            How Does It
                            <span> Work?</span>
                        </h2>

                        <p>
                            Getting started with CyberEye360 is simple.
                            Follow these three basic steps.
                        </p>

                    </div>


                    <div className="steps-container">

                        <div className="step-card">

                            <div className="step-number">01</div>

                            <div className="step-icon">🧰</div>

                            <h3>Choose a Tool</h3>

                            <p>
                                Browse the available cybersecurity tools
                                and select the one you need.
                            </p>

                        </div>


                        <div className="step-connector">→</div>


                        <div className="step-card">

                            <div className="step-number">02</div>

                            <div className="step-icon">⌨️</div>

                            <h3>Enter Details</h3>

                            <p>
                                Provide the required information based
                                on the selected tool.
                            </p>

                        </div>


                        <div className="step-connector">→</div>


                        <div className="step-card">

                            <div className="step-number">03</div>

                            <div className="step-icon">📊</div>

                            <h3>View Results</h3>

                            <p>
                                Review the available results and
                                understand the provided suggestions.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= SECURITY AWARENESS ================= */}

            <section className="awareness-section">

                <div className="awareness-container">

                    <div className="awareness-content">

                        <span className="section-tag">
                            STAY CYBER AWARE
                        </span>

                        <h2>
                            Your Digital Safety
                            Starts With
                            <span> Awareness.</span>
                        </h2>

                        <p>
                            Cyber threats are constantly evolving.
                            Understanding common online risks and
                            following safe digital practices can help
                            you make better security decisions.
                        </p>

                        <ul>
                            <li>✓ Use strong and unique passwords.</li>
                            <li>✓ Avoid suspicious links and attachments.</li>
                            <li>✓ Keep your software updated.</li>
                            <li>✓ Protect your personal information.</li>
                        </ul>

                        <Link to="/about" className="primary-btn">
                            Learn Security Basics <span>→</span>
                        </Link>

                    </div>


                    <div className="awareness-visual">

                        <div className="awareness-shield">
                            🛡️
                        </div>

                        <div className="awareness-circle circle-a"></div>
                        <div className="awareness-circle circle-b"></div>

                        <div className="awareness-label label-one">
                            🔐 Strong Passwords
                        </div>

                        <div className="awareness-label label-two">
                            🌐 Safe Browsing
                        </div>

                        <div className="awareness-label label-three">
                            🔒 Data Privacy
                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FAQ SECTION ================= */}

            <section className="faq-section">

                <div className="section-container">

                    <div className="section-heading">

                        <span className="section-tag">
                            GOT QUESTIONS?
                        </span>

                        <h2>
                            Frequently Asked
                            <span> Questions</span>
                        </h2>

                        <p>
                            Find answers to some common questions
                            about CyberEye360.
                        </p>

                    </div>


                    <div className="faq-container">

                        {faqs.map((faq, index) => (

                            <div
                                className={`faq-item ${
                                    activeFaq === index ? "faq-active" : ""
                                }`}
                                key={index}
                            >

                                <button
                                    className="faq-question"
                                    onClick={() => toggleFaq(index)}
                                    aria-expanded={activeFaq === index}
                                >

                                    <span>{faq.question}</span>

                                    <span className="faq-arrow">
                                        {activeFaq === index ? "−" : "+"}
                                    </span>

                                </button>


                                {activeFaq === index && (

                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= CTA SECTION ================= */}

            <section className="cta-section">

                <div className="cta-container">

                    <div className="cta-content">

                        <span className="cta-tag">
                            TAKE THE NEXT STEP
                        </span>

                        <h2>
                            Build a Safer Digital
                            <span> Experience Today.</span>
                        </h2>

                        <p>
                            Explore cybersecurity tools, improve your
                            awareness and take a smarter approach
                            towards digital security.
                        </p>

                        <Link to="/tools" className="cta-btn">
                            Explore Cyber Tools <span>→</span>
                        </Link>

                    </div>

                    <div className="cta-decoration">
                        🛡️
                    </div>

                </div>

            </section>

        </main>
    
    </>
  )
}

export default Home
