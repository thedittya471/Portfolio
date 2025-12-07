import React from 'react'

const AboutBox = () => {
  const stats = [
    { number: "2+", title: "Projects", icon: "🚀" },
    { number: "50+", title: "Hours", icon: "⏱️" },
    { number: "2+", title: "Certs", icon: "📜" },
    { number: "10+", title: "Tech", icon: "🔧" }
  ];

  return (
    <div className="about__achievements">
      <div className="about__achievements-header">
        <span className="about__achievements-line"></span>
        <span className="about__achievements-label">My Journey So Far</span>
        <span className="about__achievements-line"></span>
      </div>
      
      <div className="about__achievements-track">
        {stats.map((stat, index) => (
          <div className="about__achievement" key={index} style={{ '--index': index }}>
            <div className="about__achievement-card">
              <div className="about__achievement-bg"></div>
              <span className="about__achievement-icon">{stat.icon}</span>
              <div className="about__achievement-info">
                <span className="about__achievement-number">{stat.number}</span>
                <span className="about__achievement-title">{stat.title}</span>
              </div>
              <div className="about__achievement-glow"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="about__achievements-footer">
        <span className="about__achievements-text">and counting...</span>
      </div>
    </div>
  )
}

export default AboutBox