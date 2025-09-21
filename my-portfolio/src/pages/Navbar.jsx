import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const getActiveLink = () => {
    if(location.pathname === "/") return "home";
    if(location.pathname === "/skills") return "skills";
    if(location.pathname === "/contact") return "contact";
    return "";
  }

  const activeLink = getActiveLink();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
 <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --accent-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          --success-gradient: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          --warning-gradient: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
          
          --bg-primary: #0a0e27;
          --bg-secondary: #1a1d35;
          --bg-navbar: rgba(10, 14, 39, 0.95);
          --bg-card: rgba(255, 255, 255, 0.03);
          --text-primary: #ffffff;
          --text-secondary: #b8bcc8;
          --text-accent: #667eea;
          
          --shadow-glow: 0 0 40px rgba(102, 126, 234, 0.3);
          --shadow-navbar: 0 10px 30px rgba(0, 0, 0, 0.3);
          --border-glass: rgba(255, 255, 255, 0.1);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--bg-primary);
          color: var(--text-primary);
        }

        /* Navbar Container */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1rem 5%;
          background: ${isScrolled ? 'var(--bg-navbar)' : 'transparent'};
          backdrop-filter: blur(20px);
          border-bottom: ${isScrolled ? '1px solid var(--border-glass)' : 'none'};
          box-shadow: ${isScrolled ? 'var(--shadow-navbar)' : 'none'};
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          display: flex;
          justify-content: space-between;
          align-items: center;
          min-height: 80px;
        }

        /* Logo Section */
        .navbar-brand {
          font-size: 2rem;
          font-weight: 800;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: logoGlow 3s ease-in-out infinite alternate;
        }

        .navbar-brand:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 0 20px rgba(102, 126, 234, 0.6));
        }

        @keyframes logoGlow {
          from { filter: drop-shadow(0 0 5px rgba(102, 126, 234, 0.3)); }
          to { filter: drop-shadow(0 0 15px rgba(102, 126, 234, 0.8)); }
        }

        /* Navigation Menu */
        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
          list-style: none;
        }

        /* Navigation Links */
        .btn {
          padding: 0.8rem 1.5rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: transparent;
          color: var(--text-primary);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .btn::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 2px;
          transition: width 0.3s ease;
        }

        /* Blue Button */
        .btn.blue {
          border-color: rgba(102, 126, 234, 0.4);
          color: #667eea;
        }

        .btn.blue:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
        }

        .btn.blue::after {
          background: #667eea;
        }

        .btn.blue:hover::after,
        .btn.blue.active::after {
          width: 100%;
        }

        .btn.blue.active {
          border-color: #667eea;
          color: #667eea;
        }

        /* Yellow Button */
        .btn.yellow {
          border-color: rgba(254, 225, 64, 0.4);
          color: #fee140;
        }

        .btn.yellow:hover {
          border-color: #fee140;
          color: #fee140;
          transform: translateY(-2px);
        }

        .btn.yellow::after {
          background: #fee140;
        }

        .btn.yellow:hover::after,
        .btn.yellow.active::after {
          width: 100%;
        }

        .btn.yellow.active {
          border-color: #fee140;
          color: #fee140;
        }

        /* Purple Button */
        .btn.purple {
          border-color: rgba(79, 172, 254, 0.4);
          color: #4facfe;
        }

        .btn.purple:hover {
          border-color: #4facfe;
          color: #4facfe;
          transform: translateY(-2px);
        }

        .btn.purple::after {
          background: #4facfe;
        }

        .btn.purple:hover::after,
        .btn.purple.active::after {
          width: 100%;
        }

        .btn.purple.active {
          border-color: #4facfe;
          color: #4facfe;
        }

        /* Mobile Menu Toggle */
        .mobile-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 4px;
          padding: 0.5rem;
        }

        .mobile-toggle span {
          width: 25px;
          height: 3px;
          background: var(--primary-gradient);
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform-origin: center;
        }

        .mobile-toggle.active span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .mobile-toggle.active span:nth-child(2) {
          opacity: 0;
          transform: scale(0);
        }

        .mobile-toggle.active span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        /* Progress Bar */
        .scroll-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: var(--primary-gradient);
          border-radius: 0 3px 0 0;
          transition: width 0.1s ease;
          width: ${Math.min((scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100, 100)}%;
        }

        /* Floating Animation */
        .navbar {
          animation: navbarFloat 6s ease-in-out infinite;
        }

        @keyframes navbarFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }

        /* Particle Effect */
        .navbar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(240, 147, 251, 0.05) 0%, transparent 50%);
          pointer-events: none;
          border-radius: 0;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .navbar {
            padding: 1rem 3%;
          }

          .navbar-menu {
            position: fixed;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-navbar);
            backdrop-filter: blur(20px);
            border-top: 1px solid var(--border-glass);
            flex-direction: column;
            padding: 2rem 0;
            gap: 1.5rem;
            transform: translateY(${isMobileMenuOpen ? '0' : '-100%'});
            opacity: ${isMobileMenuOpen ? '1' : '0'};
            visibility: ${isMobileMenuOpen ? 'visible' : 'hidden'};
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          }

          .mobile-toggle {
            display: flex;
          }

          .btn {
            padding: 0.7rem 1.2rem;
            width: 60%;
            text-align: center;
            margin: 0 auto;
          }

          .navbar-brand {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .navbar {
            padding: 0.8rem 1rem;
          }

          .navbar-brand {
            font-size: 1.5rem;
          }

          .btn {
            width: 70%;
            padding: 0.6rem 1rem;
            font-size: 0.9rem;
          }

          .mobile-toggle span {
            width: 20px;
            height: 2px;
          }
        }

        /* Hover Effects for Desktop */
        @media (hover: hover) {
          .btn {
            position: relative;
          }
        }

        /* Glass Effect Enhancement */
        .navbar {
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: linear-gradient(
            135deg, 
            rgba(255, 255, 255, 0.02) 0%, 
            rgba(255, 255, 255, 0.01) 100%
          );
        }

        /* Advanced Animations */
        .btn {
          animation: none;
        }

        /* Focus States for Accessibility */
        .btn:focus {
          outline: 2px solid rgba(102, 126, 234, 0.5);
          outline-offset: 2px;
        }

        .mobile-toggle:focus {
          outline: 2px solid rgba(102, 126, 234, 0.5);
          outline-offset: 2px;
          border-radius: 4px;
        }
      `}</style>
    <nav className="navbar">
      <div className="navbar-brand">ZK</div>

      <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <li>
          <Link to="/" className={`btn blue ${activeLink === 'home' ? 'active' : ''}`}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/skills" className={`btn yellow ${activeLink === 'skills' ? 'active' : ''}`}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="/contact" className={`btn purple ${activeLink === 'contact' ? 'active' : ''}`}>
            Contact
          </Link>
        </li>
      </ul>

      <div 
        className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="scroll-progress" style={{width: `${Math.min((scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100, 100)}%`}}></div>
    </nav>
    </>
  );
}

export default Navbar;

