import React from 'react'
import './testimonials.css'
import Image1 from '../../assets/avatar-1.svg';
import Image3 from '../../assets/avatar-3.svg';
import {Swiper, SwiperSlide} from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const data = [
  {
    id: 1,
    image: Image1,
    title: "John Doe",
    subtitle: "Product Designer at Dribble",
    comment:
      "I enjoy working with the theme and learn so much. You guys make the process fun and interesting. Good luck! 👍",
    rating: 5,
  },
  {
    id: 2,
    image: Image3,
    title: "Jane Smith",
    subtitle: "Senior Developer at Google",
    comment:
      "Amazing work! The attention to detail and creativity really stands out. Highly recommend working together!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className='testimonials container section' id="testimonials">
      <h2 className="section__title">Testimonials</h2>

      <div className="testimonials__wrapper">
        {/* Background decorations */}
        <div className="testimonials__bg-shape testimonials__bg-shape--1"></div>
        <div className="testimonials__bg-shape testimonials__bg-shape--2"></div>
        <div className="testimonials__quote-icon">"</div>

        <Swiper 
          className="testimonials__container"
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          grabCursor={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
        >
          {data.map(({id, image, title, subtitle, comment, rating}) => {
            return (
              <SwiperSlide className="testimonials__item" key={id}>
                <div className="testimonials__card">
                  <div className="testimonials__card-header">
                    <div className="testimonials__avatar-wrapper">
                      <div className="testimonials__avatar-ring"></div>
                      <img src={image} alt={title} className="testimonials__avatar" />
                    </div>
                    <div className="testimonials__info">
                      <h3 className="testimonials__name">{title}</h3>
                      <span className="testimonials__role">{subtitle}</span>
                      <div className="testimonials__rating">
                        {[...Array(rating)].map((_, i) => (
                          <span key={i} className="testimonials__star">⭐</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="testimonials__content">
                    <span className="testimonials__quote-mark">"</span>
                    <p className="testimonials__comment">{comment}</p>
                    <span className="testimonials__quote-mark testimonials__quote-mark--end">"</span>
                  </div>
                  <div className="testimonials__card-decoration"></div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials