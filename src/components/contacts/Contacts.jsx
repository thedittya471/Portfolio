import React from 'react'
import './contacts.css'

const Contacts = () => {
  return (
    <section className="contact__section container section" id="contacts">
      <h2 className="section__title">Get In Touch</h2>

      <div className="contact__wrapper">
        {/* Background decorations */}
        <div className="contact__bg-shape contact__bg-shape--1"></div>
        <div className="contact__bg-shape contact__bg-shape--2"></div>
        <div className="contact__bg-shape contact__bg-shape--3"></div>
        <div className="contact__bg-glow"></div>

        {/* Floating emojis */}
        <div className="contact__float contact__float--1">💬</div>
        <div className="contact__float contact__float--2">📧</div>
        <div className="contact__float contact__float--3">🚀</div>
        <div className="contact__float contact__float--4">✨</div>

        <div className="contact__container grid">
          <div className="contact__info">
            <div className="contact__info-header">
              <div className="contact__info-badge">
                <span>👋</span> Say Hello!
              </div>
              <h3 className="contact__info-title">Let's work together</h3>
              <p className="contact__info-desc">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
              </p>
            </div>

            <div className="contact__cards">
              <div className="contact__card">
                <div className="contact__card-icon">
                  <i className="icon-envelope"></i>
                </div>
                <div className="contact__card-content">
                  <span className="contact__card-title">Email</span>
                  <p className="contact__card-data">
                    <a href="mailto:dittyamaity@gmail.com">dittyamaity@gmail.com</a>
                  </p>
                </div>
                <div className="contact__card-arrow">
                  <i className="icon-arrow-right"></i>
                </div>
                <div className="contact__card-shine"></div>
              </div>

              <div className="contact__card">
                <div className="contact__card-icon">
                  <i className="icon-phone"></i>
                </div>
                <div className="contact__card-content">
                  <span className="contact__card-title">Phone</span>
                  <p className="contact__card-data">
                    <a href="tel:+918825394936">+91 8825394936</a>
                  </p>
                </div>
                <div className="contact__card-arrow">
                  <i className="icon-arrow-right"></i>
                </div>
                <div className="contact__card-shine"></div>
              </div>

              <div className="contact__card">
                <div className="contact__card-icon">
                  <i className="icon-location-pin"></i>
                </div>
                <div className="contact__card-content">
                  <span className="contact__card-title">Location</span>
                  <p className="contact__card-data">Sonipat, India</p>
                </div>
                <div className="contact__card-arrow">
                  <i className="icon-arrow-right"></i>
                </div>
                <div className="contact__card-shine"></div>
              </div>
            </div>

            <div className="contact__availability">
              <div className="contact__availability-dot"></div>
              <span>Currently available for freelance work</span>
            </div>
          </div>

          <form action="" className="contact__form">
            <div className="contact__form-header">
              <span className="contact__form-icon">✉️</span>
              <h3 className="contact__title">Send me a message</h3>
            </div>
            
            <div className="contact__form-group">
              <div className="contact__form-div">
                <label className="contact__form-label">Your Name</label>
                <input type="text" className="contact__form-input" placeholder='Enter Your Name'/>
                <i className="icon-user contact__input-icon"></i>
              </div>

              <div className="contact__form-div">
                <label className="contact__form-label">Your Email</label>
                <input type="email" className="contact__form-input" placeholder='Enter Your Email'/>
                <i className="icon-envelope contact__input-icon"></i>
              </div>
            </div>

            <div className="contact__form-div">
              <label className="contact__form-label">Subject</label>
              <input type="text" className="contact__form-input" placeholder='Project Discussion'/>
              <i className="icon-note contact__input-icon"></i>
            </div>

            <div className="contact__form-div contact__form-area">
              <label className="contact__form-label">Your Message</label>
              <textarea name="" id="" cols="30" rows="10" className='contact__form-input' placeholder='Write your message here...'></textarea>
            </div>

            <div className="contact__submit">
              <button className="contact__button" type="submit">
                <span>Send Message</span>
                <i className="icon-paper-plane"></i>
                <div className="contact__button-ripple"></div>
              </button>
            </div>

            <div className="contact__form-decoration"></div>
            <div className="contact__form-corner contact__form-corner--tl"></div>
            <div className="contact__form-corner contact__form-corner--br"></div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contacts