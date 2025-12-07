import React from 'react'
import './resume.css';
import Data from './Data';
import Card from './Card';

const Resume = () => {
  return (
    <section className="resume container section" id="resume">
      <h2 className="section__title">Experience</h2>

      <div className="resume__wrapper">
        {/* Background decorations */}
        <div className="resume__bg-shape resume__bg-shape--1"></div>
        <div className="resume__bg-shape resume__bg-shape--2"></div>
        <div className="resume__bg-glow"></div>

        <div className="resume__container grid">
          <div className="resume__column">
            <div className="resume__header">
              <div className="resume__header-icon-wrap">
                <i className="icon-graduation resume__header-icon"></i>
              </div>
              <div>
                <h3 className="resume__header-title">Education</h3>
                <span className="resume__header-subtitle">My academic journey</span>
              </div>
            </div>
            <div className="timeline">
              <div className="timeline__line"></div>
              {Data.map((val, id) => {
                if (val.category === "education") {
                  return (
                    <Card
                      key={id}
                      icon={val.icon}
                      title={val.title}
                      year={val.year}
                      desc={val.desc}
                      index={id}
                    />
                  )
                }
                return null;
              })}
            </div>
          </div>

          <div className="resume__divider">
            <div className="resume__divider-line"></div>
            <div className="resume__divider-icon">
              <i className="icon-rocket"></i>
            </div>
            <div className="resume__divider-line"></div>
          </div>

          <div className="resume__column">
            <div className="resume__header">
              <div className="resume__header-icon-wrap">
                <i className="icon-briefcase resume__header-icon"></i>
              </div>
              <div>
                <h3 className="resume__header-title">Work Experience</h3>
                <span className="resume__header-subtitle">My professional path</span>
              </div>
            </div>
            <div className="timeline">
              <div className="timeline__line"></div>
              {Data.map((val, index) => {
                if (val.category === "experience") {
                  return (
                    <Card
                      key={index}
                      icon={val.icon}
                      title={val.title}
                      year={val.year}
                      desc={val.desc}
                      index={index}
                    />
                  )
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume