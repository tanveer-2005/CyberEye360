import React from 'react'
import { useState } from "react";
import { Link } from "react-router-dom";
import "./assets/Contact.css";
const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        category: "",
        subject: "",
        message: ""
    });

    const [file, setFile] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setSubmitted(true);

        setFormData({
            name: "",
            email: "",
            category: "",
            subject: "",
            message: ""
        });

        setFile(null);
        e.target.reset();
    };

  return (
    <>
     <main className="contact-page">

            {/* PAGE HEADING */}

            <section className="contact-header">

                <span className="contact-tag">
                    CONTACT & SUPPORT
                </span>

                <h1>
                    How Can We <span>Help You?</span>
                </h1>

                <p>
                    Have a question, facing a technical issue or need
                    assistance with our cybersecurity tools?
                    Send us a message and let us know how we can help.
                </p>

            </section>


            {/* CONTACT CONTENT */}

            <section className="contact-main">

                <div className="contact-container">

                    {/* LEFT INFORMATION SECTION */}

                    <div className="contact-info">

                        <span className="info-tag">
                            WE ARE HERE TO HELP
                        </span>

                        <h2>
                            Let's Make Your
                            <span> Experience Better.</span>
                        </h2>

                        <p className="info-description">
                            Your feedback matters to us. Whether you
                            have encountered a problem or want to
                            suggest an improvement, feel free to
                            reach out.
                        </p>


                        <div className="info-items">

                            <div className="info-item">

                                <div className="info-icon">
                                    ✉
                                </div>

                                <div>
                                    <h4>Email Support</h4>
                                    <p>Get in touch with our team.</p>
                                </div>

                            </div>


                            <div className="info-item">

                                <div className="info-icon">
                                    🛠
                                </div>

                                <div>
                                    <h4>Technical Support</h4>
                                    <p>Report bugs and technical issues.</p>
                                </div>

                            </div>


                            <div className="info-item">

                                <div className="info-icon">
                                    💡
                                </div>

                                <div>
                                    <h4>Suggestions</h4>
                                    <p>Share ideas to improve our platform.</p>
                                </div>

                            </div>

                        </div>


                        <div className="contact-note">

                            <div className="note-icon">🛡️</div>

                            <div>
                                <h4>Your Security Matters</h4>
                                <p>
                                    Never share passwords, OTPs or
                                    sensitive personal information
                                    through this form.
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* RIGHT CONTACT FORM */}

                    <div className="contact-form-card">

                        <div className="form-heading">

                            <h2>Send Us a Message</h2>

                            <p>
                                Fill in the details below to report
                                your issue or send an inquiry.
                            </p>

                        </div>


                        {submitted && (

                            <div className="success-message">
                                <span>✓</span>
                                Your message has been submitted successfully.
                                (Demo submission only)
                            </div>

                        )}


                        <form onSubmit={handleSubmit}>

                            {/* NAME AND EMAIL */}

                            <div className="form-row">

                                <div className="form-group">

                                    <label htmlFor="name">
                                        Full Name <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label htmlFor="email">
                                        Email Address <span>*</span>
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>


                            {/* ISSUE CATEGORY */}

                            <div className="form-group">

                                <label htmlFor="category">
                                    Issue Category <span>*</span>
                                </label>

                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="" disabled>
                                        Select an issue category
                                    </option>

                                    <option value="Tool Not Working">
                                        Tool Not Working
                                    </option>

                                    <option value="Technical Error">
                                        Technical Error
                                    </option>

                                    <option value="Login / Account Issue">
                                        Login / Account Issue
                                    </option>

                                    <option value="Bug Report">
                                        Bug Report
                                    </option>

                                    <option value="Feature Request">
                                        Feature Request
                                    </option>

                                    <option value="General Inquiry">
                                        General Inquiry
                                    </option>

                                </select>

                            </div>


                            {/* SUBJECT */}

                            <div className="form-group">

                                <label htmlFor="subject">
                                    Subject <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    placeholder="Enter the subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* MESSAGE */}

                            <div className="form-group">

                                <label htmlFor="message">
                                    Describe Your Problem <span>*</span>
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Explain your problem in detail..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>

                            </div>


                            {/* ATTACHMENT */}

                            <div className="form-group">

                                <label htmlFor="attachment">
                                    Attach Screenshot
                                    <small> (Optional)</small>
                                </label>

                                <div className="file-upload">

                                    <input
                                        type="file"
                                        id="attachment"
                                        accept="image/png, image/jpeg, image/webp"
                                        onChange={(e) => {
                                            setFile(e.target.files[0] || null);
                                            setSubmitted(false);
                                        }}
                                    />

                                    <span className="upload-icon">📎</span>

                                    <span>
                                        {file
                                            ? file.name
                                            : "Choose an image (PNG, JPG, WEBP)"
                                        }
                                    </span>

                                </div>

                                <small className="file-hint">
                                    Maximum file size: 5 MB.
                                </small>

                            </div>


                            {/* SUBMIT BUTTON */}

                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={file && file.size > 5 * 1024 * 1024}
                            >
                                Submit Message <span>→</span>
                            </button>

                            {file && file.size > 5 * 1024 * 1024 && (
                                <p className="file-error">
                                    File size must be less than 5 MB.
                                </p>
                            )}

                            <p className="form-disclaimer">
                                Your information is used only for this
                                frontend demonstration and is not sent
                                to a server.
                            </p>

                        </form>

                    </div>

                </div>

            </section>


            {/* BOTTOM SECTION */}

            <section className="contact-bottom">

                <div>
                    <h2>Need More Information?</h2>

                    <p>
                        Explore CyberEye360 and discover our
                        cybersecurity tools and resources.
                    </p>
                </div>

                <Link to="/tools" className="contact-explore-btn">
                    Explore Cyber Tools →
                </Link>

            </section>

        </main>
    </>
  )
}

export default Contact
