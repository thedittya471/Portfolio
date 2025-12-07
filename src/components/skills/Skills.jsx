import React from 'react';
import './skills.css';

const skillsData = [
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Go", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
];

function Skills() {
  const orbitSize = 440;
  const radius = 192; // Distance from center to icon center
  const total = skillsData.length;
  const iconSize = 56;

  // Split skills into two rows for mobile
  const topRowSkills = skillsData.slice(0, Math.ceil(skillsData.length / 2));
  const bottomRowSkills = skillsData.slice(Math.ceil(skillsData.length / 2));

  return (
    <section className="skills container section" id="skills">
      <h2 className="section__title">Skills</h2>

      {/* Desktop/Tablet - Orbital View */}
      <div className="skills__wrapper skills__wrapper--orbit">
        {/* Animated grid background */}
        <div className="skills__grid"></div>

        {/* Floating code snippets */}
        <div className="skills__code skills__code--1">{'<code/>'}</div>
        <div className="skills__code skills__code--2">{'{ }'}</div>
        <div className="skills__code skills__code--3">{'</>'}</div>
        <div className="skills__code skills__code--4">{'()'}</div>
        <div className="skills__code skills__code--5">{'[]'}</div>

        {/* Background glow effects */}
        <div className="skills__glow skills__glow--1"></div>
        <div className="skills__glow skills__glow--2"></div>
        <div className="skills__glow skills__glow--3"></div>
        <div className="skills__glow skills__glow--4"></div>

        {/* Decorative elements */}
        <div className="skills__decoration skills__decoration--1"></div>
        <div className="skills__decoration skills__decoration--2"></div>
        <div className="skills__decoration skills__decoration--3"></div>
        <div className="skills__decoration skills__decoration--4"></div>
        <div className="skills__decoration skills__decoration--5"></div>

        {/* Floating shapes */}
        <div className="skills__shape skills__shape--1">⚡</div>
        <div className="skills__shape skills__shape--2">✨</div>
        <div className="skills__shape skills__shape--3">🚀</div>
        <div className="skills__shape skills__shape--4">⭐</div>
        <div className="skills__shape skills__shape--5">💡</div>
        <div className="skills__shape skills__shape--6">🔥</div>
        <div className="skills__shape skills__shape--7">💫</div>
        <div className="skills__shape skills__shape--8">⚙️</div>

        {/* Multiple orbit rings */}
        <div className="skills__orbit-ring skills__orbit-ring--outer"></div>
        <div className="skills__orbit-ring skills__orbit-ring--inner"></div>
        <div className="skills__orbit-ring skills__orbit-ring--pulse"></div>

        {/* Connecting lines SVG */}
        <svg className="skills__connections" viewBox="0 0 440 440">
          <circle cx="220" cy="220" r="200" className="skills__connection-circle" />
          <circle cx="220" cy="220" r="160" className="skills__connection-circle skills__connection-circle--2" />
          <circle cx="220" cy="220" r="120" className="skills__connection-circle skills__connection-circle--3" />
          {/* Radial lines */}
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * 2 * Math.PI;
            const x2 = 220 + Math.cos(angle) * 200;
            const y2 = 220 + Math.sin(angle) * 200;
            return (
              <line 
                key={i} 
                x1="220" 
                y1="220" 
                x2={x2} 
                y2={y2} 
                className="skills__radial-line"
              />
            );
          })}
        </svg>

        {/* Center content */}
        <div className="skills__center">
          <div className="skills__center-ring skills__center-ring--1"></div>
          <div className="skills__center-ring skills__center-ring--2"></div>
          <div className="skills__center-glow"></div>
          <div className="skills__center-content">
            <span className="skills__center-icon">💻</span>
            <h3 className="skills__center-title">Tech Stack</h3>
            <p className="skills__center-text">Building the future...</p>
          </div>
        </div>

        {/* Orbiting icons */}
        <div className="skills__orbit">
          {skillsData.map((skill, index) => {
            const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
            // Position from center of orbit container
            const centerX = orbitSize / 2;
            const centerY = orbitSize / 2;
            const x = centerX + Math.cos(angle) * radius - iconSize / 2;
            const y = centerY + Math.sin(angle) * radius - iconSize / 2;
            
            const isTop = Math.sin(angle) < -0.3;
            const isBottom = Math.sin(angle) > 0.3;
            const isLeft = Math.cos(angle) < -0.3;

            let tooltipPosition = 'top';
            if (isBottom) tooltipPosition = 'bottom';
            else if (isLeft) tooltipPosition = 'left';
            else if (!isTop) tooltipPosition = 'right';

            return (
              <div
                className="skills__item"
                key={index}
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                }}
              >
                <div className="skills__icon-wrapper" style={{ '--index': index }}>
                  <div className="skills__icon-pulse"></div>
                  <img src={skill.icon} alt={skill.name} className="skills__icon" />
                  <span className={`skills__tooltip skills__tooltip--${tooltipPosition}`}>
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating particles - more particles */}
        <div className="skills__particles">
          {[...Array(50)].map((_, i) => (
            <span 
              key={i} 
              className="skills__particle" 
              style={{ 
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${3 + Math.random() * 5}s`,
                '--size': `${3 + Math.random() * 5}px`
              }}
            ></span>
          ))}
        </div>

        {/* Animated lines */}
        <div className="skills__lines">
          <div className="skills__line skills__line--1"></div>
          <div className="skills__line skills__line--2"></div>
          <div className="skills__line skills__line--3"></div>
          <div className="skills__line skills__line--4"></div>
        </div>

        {/* Corner decorations */}
        <div className="skills__corner skills__corner--tl"></div>
        <div className="skills__corner skills__corner--tr"></div>
        <div className="skills__corner skills__corner--bl"></div>
        <div className="skills__corner skills__corner--br"></div>
      </div>

      {/* Mobile - Dual Row Horizontal Scroll */}
      <div className="skills__wrapper skills__wrapper--mobile">
        {/* Top row - scrolls left */}
        <div className="skills__mobile-row skills__mobile-row--top">
          <div className="skills__mobile-track skills__mobile-track--left">
            {[...topRowSkills, ...topRowSkills].map((skill, index) => (
              <div className="skills__mobile-item" key={index}>
                <img src={skill.icon} alt={skill.name} className="skills__mobile-img" />
              </div>
            ))}
          </div>
        </div>

        {/* Center text */}
        <div className="skills__mobile-center">
          <span className="skills__mobile-emoji">💻</span>
          <h3 className="skills__mobile-title">My Tech Stack</h3>
          <p className="skills__mobile-subtitle">Technologies I work with</p>
        </div>

        {/* Bottom row - scrolls right */}
        <div className="skills__mobile-row skills__mobile-row--bottom">
          <div className="skills__mobile-track skills__mobile-track--right">
            {[...bottomRowSkills, ...bottomRowSkills].map((skill, index) => (
              <div className="skills__mobile-item" key={index}>
                <img src={skill.icon} alt={skill.name} className="skills__mobile-img" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
