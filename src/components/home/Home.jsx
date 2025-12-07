import React from 'react'
import './home.css';
import Me from '../../assets/avatar-1.svg';
import HeaderSocials from './HeaderSocials';
import ScrollDown from './ScrollDown';
import Shapes from './Shapes';

const Home = () => {
  return (
    <section className="home container" id="home">
      {/* Background decorations */}
      <div className="home__bg-glow home__bg-glow--1"></div>
      <div className="home__bg-glow home__bg-glow--2"></div>

      <div className="intro">
        <div className="home__img-wrapper">
          <div className="home__img-ring"></div>
          <div className="home__img-ring home__img-ring--2"></div>
          <div className="home__img-glow"></div>
          <img src={Me} alt="Dittya Maity" className="home__img" />
        </div>

        <div className="home__content">
          <span className="home__greeting">
            <span className="home__wave">👋</span> Hello, I'm
          </span>
          <h1 className="home__name">Dittya Maity</h1>
          <div className="home__title-wrapper">
            <span className="home__title-line"></span>
            <span className="home__education">Aspiring Software Engineer</span>
            <span className="home__title-line"></span>
          </div>
          <p className="home__description">
            Passionate about building innovative web applications and exploring cutting-edge technologies.
          </p>

          <HeaderSocials />

          <div className="home__buttons">
            <a href="#contacts" className="btn">
              <span>Hire Me</span>
              <i className="icon-paper-plane"></i>
            </a>
            <a 
              href="/cv.pdf" 
              className="btn btn__secondary"
              download="Dittya_Maity_CV.pdf"
            >
              <span>Download CV</span>
              <i className="icon-cloud-download"></i>
            </a>
          </div>
        </div>
      </div>

      <ScrollDown />
      
      <Shapes />
    </section>
  )
}

export default Home