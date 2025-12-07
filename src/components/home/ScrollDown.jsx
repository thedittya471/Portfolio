import React from 'react'

const ScrollDown = () => {
  return (
    <a href="#about" className="scroll__down">
      <div className="scroll__box">
        <div className="scroll__wheel"></div>
      </div>
      <span className="scroll__text">Scroll Down</span>
      <div className="scroll__arrows">
        <span className="scroll__arrow"></span>
        <span className="scroll__arrow"></span>
      </div>
    </a>
  )
}

export default ScrollDown