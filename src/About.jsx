import React from 'react'
import "./assets/About.css"
const securityLayers = [
  {
    icon: "🌐",
    title: "Network Security",
    description:
      "Understanding network infrastructure, connected assets, exposed services and potential security weaknesses.",
  },
  {
    icon: "🛡️",
    title: "Web Application Security",
    description:
      "Identifying potential security vulnerabilities and weaknesses within authorized web applications.",
  },
  {
    icon: "💻",
    title: "System & Server Security",
    description:
      "Evaluating potential security risks associated with server configurations, outdated components and system-level weaknesses.",
  },
  {
    icon: "🎣",
    title: "Phishing Analysis",
    description:
      "Analyzing suspicious content, identifying phishing indicators and improving cybersecurity awareness.",
  },
  {
    icon: "🤖",
    title: "AI-Powered Intelligence",
    description:
      "Transforming technical security findings into understandable explanations, risk summaries and actionable recommendations.",
  },
];

const problemPoints = [
  "Managing multiple independent security tools.",
  "Understanding complex technical results.",
  "Spending significant time on manual analysis.",
  "Identifying and prioritizing security vulnerabilities.",
  "Preparing detailed security assessment reports.",
  "Maintaining historical assessment records.",
];

const aiFeatures = [
  "Simplified vulnerability explanations",
  "Security risk classification",
  "Vulnerability prioritization",
  "Potential impact analysis",
  "Remediation recommendations",
  "Automated assessment summaries",
];

const technologies = [
  "Network Security Assessment",
  "Web Application Analysis",
  "Web Server Security",
  "Vulnerability Management",
  "Network Traffic Analysis",
  "Phishing Awareness",
  "Intelligent Security Reporting",
];

const benefits = [
  "Cybersecurity Students & Learners",
  "Security Analysts",
  "IT Administrators",
  "Web Application Developers",
  "Small & Medium Businesses",
  "Security Consultants",
  "Educational Institutions",
  "Startup Organizations",
];
const About = () => {
  return (
    <>
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">
            ABOUT OUR PLATFORM
          </span>

          <h1>
            About <span>CyberEye 360</span>
          </h1>

          <h2>
            Intelligent Security. Complete Visibility.
            <br />
            Stronger Protection.
          </h2>

          <p>
            CyberEye 360 is an AI-Integrated Multi-layer
            Cybersecurity Assessment Platform designed to bring
            multiple cybersecurity assessment capabilities
            together into a single, centralized environment.
          </p>

          <p>
            We aim to simplify cybersecurity through automation,
            artificial intelligence, centralized security
            management and comprehensive reporting.
          </p>

          <a href="#who-we-are" className="about-btn">
            Explore Our Platform →
          </a>
        </div>

        <div className="about-hero-visual">
          <div className="cyber-circle circle-one"></div>
          <div className="cyber-circle circle-two"></div>
          <div className="cyber-circle circle-three"></div>

          <div className="cyber-shield">
            <span>◈</span>
            <h3>360°</h3>
            <p>CYBER PROTECTION</p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-section" id="who-we-are">
        <div className="section-heading">
          <span>INTRODUCTION</span>
          <h2>Who We Are</h2>
          <p>
            Bridging traditional cybersecurity assessments
            with intelligent security solutions.
          </p>
        </div>

        <div className="who-content">
          <div className="who-card">
            <div className="who-icon">◈</div>
            <h3>Our Platform</h3>
            <p>
              CyberEye 360 is an innovative cybersecurity project
              focused on bringing multiple security assessment
              capabilities into one centralized environment.
            </p>
          </div>

          <div className="who-card">
            <div className="who-icon">⌘</div>
            <h3>Our Approach</h3>
            <p>
              We aim to transform complex technical security
              findings into meaningful, understandable and
              actionable insights through an intuitive interface.
            </p>
          </div>
        </div>
      </section>

      {/* PROBLEM AND SOLUTION */}
      <section className="problem-section">
        <div className="problem-content">
          <span className="section-label">THE CHALLENGE</span>
          <h2>The Problem We Address</h2>
          <p>
            Traditional cybersecurity assessments often involve
            multiple independent tools, complex configurations,
            extensive technical knowledge and manual analysis.
          </p>

          <div className="problem-list">
            {problemPoints.map((point, index) => (
              <div className="problem-item" key={index}>
                <span>✕</span>
                {point}
              </div>
            ))}
          </div>
        </div>

        <div className="solution-content">
          <span className="section-label">OUR APPROACH</span>
          <h2>Our Solution</h2>
          <p>
            CyberEye 360 brings network security, web application
            security, system security and phishing analysis
            together within a centralized platform.
          </p>

          <p>
            The system is designed to collect security findings,
            organize assessment results, categorize vulnerabilities
            according to severity and generate meaningful
            security insights.
          </p>

          <div className="solution-highlight">
            <span>✓</span>
            Centralized Security Assessment
          </div>

          <div className="solution-highlight">
            <span>✓</span>
            AI-Powered Security Analysis
          </div>

          <div className="solution-highlight">
            <span>✓</span>
            Actionable Security Recommendations
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-section">
        <div className="mission-card">
          <span className="mission-icon">🎯</span>
          <h2>Our Mission</h2>
          <p>
            Our mission is to simplify cybersecurity assessments
            by integrating intelligent automation, multiple
            security technologies and artificial intelligence
            into a single, accessible and user-friendly platform.
            We aim to reduce manual effort, improve security
            awareness and support informed security decisions.
          </p>
        </div>

        <div className="mission-card">
          <span className="mission-icon">🔭</span>
          <h2>Our Vision</h2>
          <p>
            Our vision is to develop a comprehensive and scalable
            cybersecurity ecosystem that provides complete
            visibility into potential security risks and helps
            users strengthen their digital security through
            meaningful insights and continuous improvement.
          </p>
        </div>
      </section>

      {/* SECURITY LAYERS */}
      <section className="layers-section">
        <div className="section-heading">
          <span>OUR CAPABILITIES</span>
          <h2>Multi-Layer Security Assessment</h2>
          <p>
            Multiple security assessment layers working together
            to provide a broader understanding of digital security.
          </p>
        </div>

        <div className="layers-grid">
          {securityLayers.map((layer, index) => (
            <div className="layer-card" key={index}>
              <div className="layer-icon">{layer.icon}</div>
              <h3>{layer.title}</h3>
              <p>{layer.description}</p>
              <span className="layer-number">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* AI ANALYSIS */}
      <section className="ai-section">
        <div className="ai-visual">
          <div className="ai-glow">
            <span>AI</span>
            <p>SECURITY INTELLIGENCE</p>
          </div>
        </div>

        <div className="ai-content">
          <span className="section-label">SMARTER SECURITY</span>
          <h2>Intelligent AI-Powered Analysis</h2>
          <p>
            Artificial intelligence is an important component
            of CyberEye 360. Instead of presenting users with
            only complex technical results, the platform aims
            to provide clear explanations of security findings,
            potential impacts and recommended improvements.
          </p>

          <div className="ai-feature-grid">
            {aiFeatures.map((feature, index) => (
              <div className="ai-feature" key={index}>
                <span>✓</span>
                {feature}
              </div>
            ))}
          </div>

          <p className="ai-note">
            AI assists users in interpreting security findings
            rather than replacing professional security judgment.
          </p>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="technology-section">
        <div className="section-heading">
          <span>INTEGRATION</span>
          <h2>Integrated Security Technologies</h2>
          <p>
            Bringing established open-source cybersecurity
            technologies and custom-developed modules together.
          </p>
        </div>

        <div className="technology-grid">
          {technologies.map((technology, index) => (
            <div className="technology-card" key={index}>
              <span>◈</span>
              {technology}
            </div>
          ))}
        </div>
      </section>

      {/* DASHBOARD AND REPORTING */}
      <section className="dashboard-section">
        <div className="dashboard-content">
          <span className="section-label">VISIBILITY & CONTROL</span>
          <h2>Centralized Security Dashboard</h2>
          <p>
            The CyberEye 360 dashboard is designed to provide
            a comprehensive overview of security assessments
            and identified risks.
          </p>
          <p>
            Users will be able to review assessment history,
            visualize vulnerability severity, understand
            security statistics and access detailed findings
            through an interactive interface.
          </p>
        </div>

        <div className="reporting-content">
          <span className="section-label">DOCUMENTATION</span>
          <h2>Automated Security Reporting</h2>
          <p>
            CyberEye 360 aims to simplify the reporting process
            through structured security assessment reports.
          </p>

          <ul>
            <li>Assessment overview</li>
            <li>Identified security findings</li>
            <li>Vulnerability severity classification</li>
            <li>AI-powered security explanations</li>
            <li>Potential security impacts</li>
            <li>Recommended remediation measures</li>
            <li>Overall security summaries</li>
          </ul>
        </div>
      </section>

      {/* WHO CAN BENEFIT */}
      <section className="benefits-section">
        <div className="section-heading">
          <span>OUR USERS</span>
          <h2>Who Can Benefit?</h2>
          <p>
            Designed to support different cybersecurity
            learning and professional environments.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <span>✓</span>
              {benefit}
            </div>
          ))}
        </div>
      </section>

      {/* ETHICAL CYBERSECURITY */}
      <section className="ethical-section">
        <div className="ethical-icon">⚖</div>
        <span className="section-label">RESPONSIBLE TECHNOLOGY</span>
        <h2>Our Commitment to Ethical Cybersecurity</h2>
        <p>
          CyberEye 360 promotes responsible, authorized and
          ethical cybersecurity practices. The platform is
          intended for educational purposes, defensive security
          research and authorized security assessments.
        </p>
        <p>
          Users must obtain appropriate permission before
          assessing any website, network, server or digital
          infrastructure. We believe cybersecurity technologies
          should be used responsibly to protect digital assets,
          improve security awareness and build a safer digital
          environment.
        </p>
      </section>

      {/* FUTURE */}
      <section className="future-section">
        <span className="section-label">LOOKING AHEAD</span>
        <h2>The Future of CyberEye 360</h2>
        <p>
          CyberEye 360 is designed with scalability and future
          expansion in mind. Future development may include
          additional security tool integrations, advanced
          vulnerability management, improved AI capabilities,
          network traffic analysis, historical security
          comparisons and enhanced security analytics.
        </p>
        <p>
          Our goal is to continuously improve the platform
          while maintaining simplicity, reliability and
          responsible cybersecurity practices.
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <h2>See Beyond Threats.</h2>
        <h3>Secure Every Angle.</h3>
        <p>
          CyberEye 360 — Assess. Analyze. Protect.
        </p>
      </section>

    </div>
    </>
  )
}

export default About
