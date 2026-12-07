
import React, { useEffect, useState } from "react";
import "./assets/Tools.css";

const toolsData = [
  {
    id: 1,
    name: "Nmap",
    category: "Network Security",
    shortDescription:
      "Network security assessment and network asset discovery.",
    icon: "🌐",
    purpose:
      "Nmap is a network discovery and security auditing tool used to identify hosts, discover open ports and understand network services.",
    role:
      "Within CyberEye 360, Nmap is intended to support network security assessments by discovering network assets, identifying exposed ports and collecting information about available services.",
    features: [
      "Network host discovery",
      "Open port identification",
      "Service and version detection",
      "Network asset discovery",
      "Network security assessment",
    ],
    output:
      "Network discovery results, detected hosts, open ports and service information.",
    documentation: "https://nmap.org/book/man.html",
  },
  {
    id: 2,
    name: "Nikto",
    category: "Web Security",
    shortDescription:
      "Web server security assessment and configuration analysis.",
    icon: "🖥️",
    purpose:
      "Nikto is an open-source web server scanner designed to identify potential security issues, outdated server components and insecure configurations.",
    role:
      "CyberEye 360 plans to use Nikto for web server security assessment to identify potential weaknesses and collect security-related findings.",
    features: [
      "Web server assessment",
      "Identification of outdated components",
      "Detection of potentially insecure files",
      "Server configuration checks",
      "Security finding collection",
    ],
    output:
      "Web server assessment results, identified issues and potential security weaknesses.",
    documentation: "https://github.com/sullo/nikto",
  },
  {
    id: 3,
    name: "OWASP ZAP",
    category: "Web Security",
    shortDescription:
      "Web application vulnerability assessment and security testing.",
    icon: "🛡️",
    purpose:
      "OWASP ZAP is an open-source web application security testing tool that helps identify potential vulnerabilities in web applications.",
    role:
      "CyberEye 360 intends to integrate OWASP ZAP to support authorized web application security assessments and collect vulnerability-related findings.",
    features: [
      "Automated web application scanning",
      "Passive security analysis",
      "Active security scanning",
      "HTTP request and response analysis",
      "Web vulnerability identification",
    ],
    output:
      "Web application security alerts, vulnerability details and risk-related findings.",
    documentation: "https://www.zaproxy.org/docs/",
  },
  {
    id: 4,
    name: "Custom Python Security Module",
    category: "Custom Modules",
    shortDescription:
      "Additional security checks and intelligent security data processing.",
    icon: "🐍",
    purpose:
      "The Custom Python Security Module is a project-developed component designed to perform additional security checks and process security assessment data.",
    role:
      "Within CyberEye 360, this module is intended to extend the platform's capabilities through custom-developed security checks, data processing and integration with other assessment modules.",
    features: [
      "Custom security checks",
      "Security data processing",
      "Assessment result organization",
      "Module integration",
      "Structured security information",
    ],
    output:
      "Processed security data, custom assessment findings and structured results.",
    documentation: "https://docs.python.org/3/",
  },
  {
    id: 5,
    name: "Phishing Detection Module",
    category: "Threat Detection",
    shortDescription:
      "Suspicious URL and message analysis for phishing indicators.",
    icon: "🎣",
    purpose:
      "The Phishing Detection Module is designed to analyze suspicious URLs and messages to identify indicators commonly associated with phishing attempts.",
    role:
      "CyberEye 360 aims to provide phishing analysis capabilities that help users understand suspicious links, identify potential warning signs and improve security awareness.",
    features: [
      "Suspicious URL analysis",
      "Phishing indicator identification",
      "Suspicious message analysis",
      "Threat-related information",
      "Security awareness support",
    ],
    output:
      "Phishing analysis results, suspicious indicators and security observations.",
    documentation: null,
  },
  {
    id: 6,
    name: "AI Security Analysis Module",
    category: "AI Intelligence",
    shortDescription:
      "Vulnerability explanations, risk analysis and remediation recommendations.",
    icon: "🤖",
    purpose:
      "The AI Security Analysis Module is designed to transform complex technical security findings into understandable explanations and meaningful security insights.",
    role:
      "Within CyberEye 360, the AI module aims to analyze collected security findings, explain potential risks, support vulnerability prioritization and provide remediation recommendations.",
    features: [
      "Simplified vulnerability explanations",
      "Security risk analysis",
      "Vulnerability prioritization",
      "Potential impact analysis",
      "Remediation recommendations",
      "Automated assessment summaries",
    ],
    output:
      "AI-generated vulnerability explanations, risk summaries and suggested remediation measures.",
    documentation: null,
  },
  {
    id: 7,
    name: "Wireshark / PyShark",
    category: "Network Security",
    shortDescription:
      "Network traffic monitoring and packet-level analysis.",
    icon: "📡",
    purpose:
      "Wireshark is a network protocol analyzer used to inspect network traffic. PyShark provides Python access to packet capture and analysis capabilities.",
    role:
      "CyberEye 360 plans to use network traffic analysis capabilities to inspect packet-level information and support network security investigations.",
    features: [
      "Network packet inspection",
      "Protocol analysis",
      "Traffic analysis",
      "Packet capture examination",
      "Network troubleshooting support",
    ],
    output:
      "Packet-level information, protocol details and network traffic observations.",
    documentation: "https://www.wireshark.org/docs/",
  },
  {
    id: 8,
    name: "OpenVAS",
    category: "Vulnerability Assessment",
    shortDescription:
      "Comprehensive vulnerability scanning and security assessment.",
    icon: "🔍",
    purpose:
      "OpenVAS is a vulnerability assessment solution used to scan systems and identify known security vulnerabilities and weaknesses.",
    role:
      "CyberEye 360 plans to use OpenVAS to support vulnerability assessment and collect security findings that can be organized and analyzed through the centralized platform.",
    features: [
      "Vulnerability scanning",
      "Security weakness identification",
      "Vulnerability assessment",
      "Severity-related findings",
      "Structured scan results",
    ],
    output:
      "Vulnerability scan results, identified weaknesses and severity-related information.",
    documentation: "https://greenbone.github.io/docs/",
  },
];

const categories = [
  "All Tools",
  "Network Security",
  "Web Security",
  "Custom Modules",
  "Threat Detection",
  "AI Intelligence",
  "Vulnerability Assessment",
];

function Tools() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Tools");
  const [selectedTool, setSelectedTool] = useState(null);

  const filteredTools = toolsData.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All Tools" ||
      tool.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Close modal using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedTool(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedTool ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedTool]);

  return (
    <div className="tools-page">

      {/* =========================
          HERO SECTION
      ========================== */}

      <section className="tools-hero">
        <div className="tools-hero-content">

          <span className="tools-tag">
            OUR SECURITY ECOSYSTEM
          </span>

          <h1>
            Security Tools & <span>Technologies</span>
          </h1>

          <p>
            Explore the powerful security tools and intelligent
            modules that form the foundation of CyberEye 360.
            Our platform brings multiple cybersecurity
            assessment capabilities together in one centralized
            environment.
          </p>

          <a href="#toolkit" className="tools-hero-btn">
            Explore Our Tools →
          </a>

        </div>

        <div className="tools-hero-visual">
          <div className="tools-orbit orbit-one"></div>
          <div className="tools-orbit orbit-two"></div>
          <div className="tools-orbit orbit-three"></div>

          <div className="tools-center">
            <span>◈</span>
            <h2>360°</h2>
            <p>SECURITY ECOSYSTEM</p>
          </div>
        </div>
      </section>

      {/* =========================
          TOOL STATISTICS
      ========================== */}

      <section className="tools-stats">

        <div className="tool-stat-card">
          <span className="stat-icon">⚙</span>
          <div>
            <h2>08</h2>
            <p>Security Tools & Modules</p>
          </div>
        </div>

        <div className="tool-stat-card">
          <span className="stat-icon">🛡️</span>
          <div>
            <h2>05+</h2>
            <p>Security Assessment Areas</p>
          </div>
        </div>

        <div className="tool-stat-card">
          <span className="stat-icon">🤖</span>
          <div>
            <h2>AI</h2>
            <p>Intelligent Security Analysis</p>
          </div>
        </div>

      </section>

      {/* =========================
          TOOLKIT SECTION
      ========================== */}

      <section className="toolkit-section" id="toolkit">

        <div className="tools-section-heading">
          <span>OUR TECHNOLOGIES</span>
          <h2>Explore Our Security Toolkit</h2>
          <p>
            Discover the tools and modules designed to support
            different layers of cybersecurity assessment
            within CyberEye 360.
          </p>
        </div>

        {/* SEARCH */}

        <div className="tools-search-container">

          <div className="tools-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search tools by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="tools-filters">

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* RESULTS COUNT */}

        <div className="tools-results-info">
          <p>
            Showing <strong>{filteredTools.length}</strong> of{" "}
            <strong>{toolsData.length}</strong> tools
          </p>
        </div>

        {/* TOOL CARDS */}

        <div className="tools-grid">

          {filteredTools.length > 0 ? (

            filteredTools.map((tool) => (

              <div className="tool-card" key={tool.id}>

                <div className="tool-card-top">

                  <div className="tool-icon">
                    {tool.icon}
                  </div>

                  <span className="tool-card-number">
                    0{tool.id}
                  </span>

                </div>

                <span className="tool-category">
                  {tool.category}
                </span>

                <h3>{tool.name}</h3>

                <p className="tool-description">
                  {tool.shortDescription}
                </p>

                <div className="tool-card-footer">

                  <button
                    className="tool-learn-btn"
                    onClick={() => setSelectedTool(tool)}
                  >
                    Learn More
                    <span>→</span>
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="tools-empty">
              <span>🔎</span>
              <h3>No Tools Found</h3>
              <p>
                Try searching with another tool name or
                selecting a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Tools");
                }}
              >
                Clear Filters
              </button>
            </div>

          )}

        </div>

      </section>

      {/* =========================
          INTEGRATION SECTION
      ========================== */}

      <section className="integration-section">

        <div className="integration-content">

          <span className="tools-label">
            CENTRALIZED SECURITY MANAGEMENT
          </span>

          <h2>
            Multiple Tools. <span>One Platform.</span>
          </h2>

          <p>
            CyberEye 360 is designed to bring multiple
            cybersecurity technologies and custom-developed
            modules together through a centralized interface.
          </p>

          <p>
            Security findings collected from different
            assessment tools can be organized and presented
            in a unified environment, helping users understand
            their security posture more effectively.
          </p>

        </div>

        <div className="integration-points">

          <div className="integration-item">
            <span>01</span>
            <div>
              <h3>Security Assessment</h3>
              <p>
                Collect findings from different security
                assessment tools.
              </p>
            </div>
          </div>

          <div className="integration-item">
            <span>02</span>
            <div>
              <h3>Centralized Processing</h3>
              <p>
                Organize and process assessment information
                within one platform.
              </p>
            </div>
          </div>

          <div className="integration-item">
            <span>03</span>
            <div>
              <h3>Intelligent Analysis</h3>
              <p>
                Support security interpretation through
                AI-powered analysis.
              </p>
            </div>
          </div>

          <div className="integration-item">
            <span>04</span>
            <div>
              <h3>Security Reporting</h3>
              <p>
                Present structured findings and
                recommendations.
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* =========================
          ETHICAL USAGE
      ========================== */}

      <section className="tools-ethical">

        <div className="ethical-symbol">
          ⚖
        </div>

        <span className="tools-label">
          RESPONSIBLE SECURITY TESTING
        </span>

        <h2>Security Through Responsible Usage</h2>

        <p>
          CyberEye 360 promotes ethical and authorized
          cybersecurity assessments. All security tools
          and modules should be used only on systems,
          networks and applications for which appropriate
          permission has been obtained.
        </p>

      </section>

      {/* =========================
          FINAL CTA
      ========================== */}

      <section className="tools-cta">

        <h2>
          Every Layer Matters.
        </h2>

        <h3>
          Every Threat Deserves Attention.
        </h3>

        <p>
          CyberEye 360 — See Beyond Threats. Secure Every Angle.
        </p>

      </section>

      {/* =========================
          TOOL DETAILS MODAL
      ========================== */}

      {selectedTool && (

        <div
          className="tool-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTool(null);
            }
          }}
        >

          <div
            className="tool-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tool-modal-title"
          >

            <button
              className="modal-close"
              onClick={() => setSelectedTool(null)}
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="modal-header">

              <div className="modal-icon">
                {selectedTool.icon}
              </div>

              <div>
                <span className="tool-category">
                  {selectedTool.category}
                </span>

                <h2 id="tool-modal-title">
                  {selectedTool.name}
                </h2>
              </div>

            </div>

            <div className="modal-body">

              <div className="modal-info-block">
                <h3>About the Tool</h3>
                <p>{selectedTool.purpose}</p>
              </div>

              <div className="modal-info-block">
                <h3>Role in CyberEye 360</h3>
                <p>{selectedTool.role}</p>
              </div>

              <div className="modal-info-block">

                <h3>Key Features</h3>

                <div className="modal-features">

                  {selectedTool.features.map((feature, index) => (

                    <div className="modal-feature" key={index}>
                      <span>✓</span>
                      {feature}
                    </div>

                  ))}

                </div>

              </div>

              <div className="modal-info-block output-block">
                <h3>Expected Assessment Output</h3>
                <p>{selectedTool.output}</p>
              </div>

            </div>

            <div className="modal-footer">

              {selectedTool.documentation && (
                <a
                  href={selectedTool.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="documentation-btn"
                >
                  Official Documentation ↗
                </a>
              )}

              <button
                className="modal-done-btn"
                onClick={() => setSelectedTool(null)}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Tools;
