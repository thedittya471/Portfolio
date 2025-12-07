import React, { useState } from 'react'
import './portfolio.css';
import Menu from './Menu';

const Portfolio = () => {
  const [items, setItems] = useState(Menu);
  const [activeFilter, setActiveFilter] = useState('all');

  const filterItem = (categoryItem) => {
    setActiveFilter(categoryItem);
    if (categoryItem === 'all') {
      setItems(Menu);
    } else {
      const updatedItems = Menu.filter((curElem) => {
        return curElem.category === categoryItem;
      });
      setItems(updatedItems);
    }
  }

  return (
    <section className="projects container section" id="work">
      <h2 className="section__title">Projects</h2>

      <div className="projects__wrapper">
        {/* Background decorations */}
        <div className="projects__bg-shape projects__bg-shape--1"></div>
        <div className="projects__bg-shape projects__bg-shape--2"></div>

        {/* Filter buttons */}
        <div className="projects__filters">
          <button 
            className={`projects__filter-btn ${activeFilter === 'all' ? 'active' : ''}`} 
            onClick={() => filterItem('all')}
          >
            <i className="icon-grid"></i>
            All
          </button>
          <button 
            className={`projects__filter-btn ${activeFilter === 'Creative' ? 'active' : ''}`} 
            onClick={() => filterItem("Creative")}
          >
            <i className="icon-bulb"></i>
            Creative
          </button>
          <button 
            className={`projects__filter-btn ${activeFilter === 'Art' ? 'active' : ''}`} 
            onClick={() => filterItem("Art")}
          >
            <i className="icon-picture"></i>
            Art
          </button>
          <button 
            className={`projects__filter-btn ${activeFilter === 'Design' ? 'active' : ''}`} 
            onClick={() => filterItem("Design")}
          >
            <i className="icon-pencil"></i>
            Design
          </button>
          <button 
            className={`projects__filter-btn ${activeFilter === 'Branding' ? 'active' : ''}`} 
            onClick={() => filterItem("Branding")}
          >
            <i className="icon-badge"></i>
            Branding
          </button>
        </div>

        {/* Projects grid */}
        <div className="projects__container grid">
          {items.map((elem, index) => {
            const { id, image, title, category } = elem;
            return (
              <div 
                className="projects__card" 
                key={id}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="projects__image-wrapper">
                  <img src={image} alt={title} className="projects__image" />
                  <div className="projects__overlay">
                    <div className="projects__overlay-content">
                      <span className="projects__category-badge">{category}</span>
                      <h3 className="projects__overlay-title">{title}</h3>
                      <div className="projects__links">
                        <a href="#" className="projects__link" title="View Project">
                          <i className="icon-eye"></i>
                        </a>
                        <a href="#" className="projects__link" title="GitHub">
                          <i className="icon-social-github"></i>
                        </a>
                        <a href="#" className="projects__link" title="Live Demo">
                          <i className="icon-link"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="projects__card-glow"></div>
                </div>
                <div className="projects__info">
                  <span className="projects__category">{category}</span>
                  <h3 className="projects__title">{title}</h3>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty state */}
        {items.length === 0 && (
          <div className="projects__empty">
            <i className="icon-folder projects__empty-icon"></i>
            <p>No projects found in this category</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Portfolio