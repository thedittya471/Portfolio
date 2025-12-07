import React from 'react'
import './about.css';
import Image from '../../assets/avatar-2.svg';
import AboutBox from './AboutBox';

const About = () => {
  return (
    <section className="about container section" id="about">
      <h2 className="section__title">Who Am I?</h2>

      <div className="about__container grid">
        <div className="about__img-wrapper">
          <div className="about__img-glow"></div>
          <div className="about__img-border"></div>
          <img src={Image} alt="Profile" className="about__img" />
          <div className="about__img-decoration about__img-decoration--1"></div>
          <div className="about__img-decoration about__img-decoration--2"></div>
          <div className="about__img-shape">⚡</div>
        </div>

        <div className="about__data">
          <div className="about__info">
            <span className="about__subtitle">Get to know me</span>
            <h3 className="about__title">A Passionate Developer & Tech Enthusiast</h3>
            <p className="about__description">
              I am currently enrolled in B.Tech CS & AI from Newton School of Technology, Rishihood University. A curious mind diving deeper into the world of tech. Currently, as an Associate of Dev Club NST x RU, I am learning to build innovative solutions and gaining hands-on experience in development.
            </p>

            <div className="about__tags">
              <span className="about__tag">Web Development</span>
              <span className="about__tag">AI/ML</span>
              <span className="about__tag">Problem Solving</span>
              <span className="about__tag">Open Source</span>
            </div>
          </div>
        </div>
      </div>

      <AboutBox />
    </section>
  )
}

export default About