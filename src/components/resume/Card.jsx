import React from 'react'

const Card = ({ icon, title, year, desc, index }) => {
  return (
    <div 
      className="timeline__item" 
      style={{ 
        animationDelay: `${index * 0.15}s`,
        '--index': index 
      }}
    >
      <div className="timeline__dot">
        <div className="timeline__dot-inner"></div>
      </div>
      <div className="timeline__content">
        <div className="timeline__header">
          <i className={`${icon} timeline__icon`}></i>
          <span className="timeline__year">{year}</span>
        </div>
        <h3 className="timeline__title">{title}</h3>
        <p className="timeline__desc">{desc}</p>
        <div className="timeline__decoration"></div>
      </div>
    </div>
  )
}

export default Card