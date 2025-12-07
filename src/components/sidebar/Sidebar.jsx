import React, { useState, useEffect } from 'react'
import './sidebar.css';
import Logo from '../../assets/logo.svg';

const Sidebar = () => {
  const [toggle, setToggle] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Check for saved theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  // Close menu when clicking a link
  const handleLinkClick = () => {
    setToggle(false);
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div className={`sidebar__overlay ${toggle ? 'active' : ''}`} onClick={() => setToggle(false)}></div>

      <aside className={toggle ? "aside show-menu" : "aside"}>
        <a href="#home" className="nav__logo" onClick={handleLinkClick}>
          <img src={Logo} alt="" />
        </a>

        <nav className="nav">
          <div className="nav__menu">
            <ul className="nav__list">
              <li className="nav__item">
                <a href="#home" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-home'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#about" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-user-following'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#skills" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-briefcase'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#resume" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-graduation'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#work" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-layers'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#testimonials" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-note'></i>
                </a>
              </li>

              <li className="nav__item">
                <a href="#contacts" className="nav__link" onClick={handleLinkClick}>
                  <i className='icon-bubble'></i>
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Dark Mode Toggle */}
        <div className={`nav__theme-toggle ${darkMode ? 'active' : ''}`} onClick={toggleDarkMode}>
          <div className="theme__toggle-inner">
            <span className="theme__icon theme__icon--sun">☀️</span>
            <span className="theme__icon theme__icon--moon">🌙</span>
          </div>
        </div>

        {/* Close button for mobile */}
        <div className="nav__close" onClick={() => setToggle(false)}>
          <i className="icon-arrow-left"></i>
        </div>

        <div className="nav__footer">
          <span className="copyright">&copy; 2025 - 2026.</span>
        </div>
      </aside>

      {/* Menu toggle button */}
      <div className={`nav__toggle ${toggle ? 'hidden' : ''}`} onClick={() => setToggle(!toggle)}>
        <i className="icon-menu"></i>
      </div>
    </>
  )
}

export default Sidebar
