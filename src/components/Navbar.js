import React,{useState} from "react";
import { Link, useNavigate  } from 'react-router-dom';
import '../styles/Navbar.css';





const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  /* This is to check the location for Option 2 
  const location = useLocation();
  const isHome = location.pathname === "/"; // Check if the user is on the homepage
  */

  /* useNavigate is being used to change the url of a button in my case */
  const navigate = useNavigate();
  const handleSectionClick = (sectionId) => {
    navigate(`/#${sectionId}`);
    setMenuOpen(false); // Close mobile menu after click
  }
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top navbar-custom">
        <div className = "container">
          <Link className="navbar-brand" to="/">
            <img
              src="/images/albeta/main.jpg"
              alt="Logo"
              height="40"
              className="d-inline-block align-top"
            />
          </Link>

          {/* Toggle Button (burger menu) */}
          <button className="navbar-toggler" onClick={toggleMenu}>
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
          </button>

          {/* Collapsible menu */}
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarNav">
            {/* LEFT side: scrollable section links */}
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <button className="nav-link btn btn-link" onClick={() => handleSectionClick('about')}>About</button>
              </li>
              <li className="nav-item">
                <button className="nav-link btn btn-link" onClick={() => handleSectionClick('my-work')}>My Work</button>
              </li>
              <li className="nav-item">
                <button className="nav-link btn btn-link" onClick={() => handleSectionClick('contact')}>Contact</button>
              </li>
            </ul>

            {/* RIGHT side: page links + social icons */}
            <div className="d-flex align-items-center gap-4">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/packaging"
                    onClick={() => setMenuOpen(false)}
                  >Packaging
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link" 
                    to="/printing"
                    onClick={() => setMenuOpen(false)}
                    >Printing</Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link" 
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    >Contact</Link>
                </li>
              </ul>

              <div className="navbar-social-icons">
                <a href="https://twitter.com/yourprofile"><i className="fab fa-twitter"></i></a>
                <a href="https://linkedin.com/in/yourprofile"><i className="fab fa-linkedin"></i></a>
                <a href="https://github.com/yourprofile"><i className="fab fa-github"></i></a>
              </div>
            </div>
          </div>
       </div>
    </nav>
    );
  };

export default Navbar;