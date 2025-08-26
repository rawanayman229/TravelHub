import React, { useRef } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import 'swiper/css';
import 'swiper/css/navigation';

import Img1 from '../assets/img1.jpg';
import Img2 from '../assets/img2.jpg';
import Img3 from '../assets/img3.jpg';
import Img4 from '../assets/img4.jpg'; 

// MockData for cards
const testimonialsData = [
  {
    image: Img1,
    name: 'Maria Garcia',
    title: 'Marketing Director, Creative Co.',
    comment: 'The level of creativity and attention to detail is outstanding. They took our initial concept and transformed it into something truly special. Our new campaign has been a massive success.',
  },
  {
    image: Img2,
    name: 'Alex Johnson',
    title: 'CEO, Tech Innovators',
    comment: 'Working with this team has been a game-changer for our company. Their dedication and expertise helped us achieve our goals faster than we ever thought possible. Truly a five-star experience!',
  },
  {
    image: Img3,
    name: 'David Smith',
    title: 'Founder, Startup Hub',
    comment: 'As a startup, we need partners who are reliable and adaptable. They exceeded our expectations on every front. I would highly recommend them to any entrepreneur.',
  },
  {
    image: Img4,
    name: 'Sophia Chen',
    title: 'Product Manager, Digital Solutions',
    comment: 'The entire process was seamless, from the initial consultation to the final delivery. Their communication is excellent, and the final product is flawless. We are thrilled with the results.',
  },
];

const TestimonialCard = ({ image, name, title, comment }) => (
  <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 flex flex-col h-full text-center sm:text-left 
  hover:scale-105 transition-scale duration-200 cursor-pointer">
    <p className="text-gray-600 italic mb-6 flex-grow">
      "{comment}"
    </p>
    <div className="flex items-center flex-col sm:flex-row mt-auto">
      <img src={image} alt={name} className="w-14 h-14 rounded-full object-cover mb-4 sm:mb-0 sm:mr-4" />
      <div>
        <h4 className="font-bold text-lg text-gray-800">{name}</h4>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  </div>
);


const TestimonialSection = () => {
  const swiperRef = useRef(null);

  return (
    <section className="py-16 bg-orange-50/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="relative text-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              What Our Customers Say
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Hear from our satisfied clients and learn how we've made a real impact. Their success stories are our greatest motivation.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex justify-center space-x-4 mt-8 md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 md:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="bg-white p-3 rounded-full shadow-md border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Previous testimonial">
              <IoArrowBack className="text-gray-600" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="bg-orange-500 text-white p-3 rounded-full shadow-md hover:bg-orange-600 transition-colors cursor-pointer"
              aria-label="Next testimonial">
              <IoArrowForward />
            </button>
          </div>
        </div>


        {/* Swiper Carousel */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={30}
          loop={true}
          breakpoints={{
            // when window width is >= 640px
            640: {
              slidesPerView: 1,
            },
            // when window width is >= 768px
            768: {
              slidesPerView: 2,
            },
            // when window width is >= 1280px
            1280: {
              slidesPerView: 3,
            },
          }}
          className="mySwiper"
        >
          {testimonialsData.map((testimonial, index) => (
            <SwiperSlide key={index} className="pb-4">
              <TestimonialCard {...testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;