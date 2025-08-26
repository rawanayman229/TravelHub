import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoPaperPlaneOutline, IoStar, IoArrowBack, IoArrowForward } from 'react-icons/io5';
import 'swiper/css';
import 'swiper/css/navigation';

// Import Photos
import romeImg from '../assets/rome.jpg';
import londonImg from '../assets/london.jpg';
import osakaImg from '../assets/osaka.jpg';
import baliImg from '../assets/bali.jpg'; 
import maldivesImg from '../assets/maldives.jpg'; 
import parisImg from '../assets/paris.jpg'; 

// MockData for cards
const destinationsData = [
{
    image: romeImg,
    location: 'Rome, Italy',
    price: '$5,42k',
    duration: '10 Days Trip',
    rating: 4.8,
},
{
    image: londonImg,
    location: 'London, UK',
    price: '$2,42k',
    duration: '07 Days Trip',
    rating: 4.7,
},
{
    image: osakaImg,
    location: 'Osaka, Japan',
    price: '$5,42k',
    duration: '10 Days Trip',
    rating: 4.8,
},
{
    image: baliImg,
    location: 'Bali, Indonesia',
    price: '$3,90k',
    duration: '12 Days Trip',
    rating: 4.9,
},
    {
    image: maldivesImg,
    location: 'maldives, South Asia',
    price: '$3,90k',
    duration: '12 Days Trip',
    rating: 4.9,
},
    {
    image: parisImg,
    location: 'Paris, France',
    price: '$3,90k',
    duration: '12 Days Trip',
    rating: 4.9,
},
];

// Card Component
const DestinationCard = ({ image, location, price, duration, rating }) => (
<div className="bg-white p-4 rounded-2xl border border-gray-100 hover:scale-105 transition-scale duration-200 cursor-pointer">
    <img src={image} alt={location} className="w-full h-60 object-cover rounded-xl mb-4" />
    <div className="flex justify-between items-center mb-3">
    <h3 className="font-bold text-lg text-gray-800">{location}</h3>
    <p className="font-bold text-orange-500">{price}</p>
    </div>
    <div className="flex items-center gap-2 text-gray-500">
    <IoPaperPlaneOutline className="text-orange-500" />
    <span>{duration}</span>
    <span className="ml-auto flex items-center gap-1">
        <IoStar className="text-yellow-400" />
        {rating}
    </span>
    </div>
</div>
);

const PopularPlacesSection = () => {
const swiperRef = useRef(null);

return (
<section className="py-16 bg-orange-50/50">
    <div className="container mx-auto px-4">
        <div className="relative text-center mb-10">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              Popular Places
            </h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">
            Suffered alteration in some form, by injected humour or good day randomised booth anim 8-bit hella wolf moon beard words.
            </p>
          </div>

          <div className="flex justify-center space-x-4 mt-6 md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 md:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="bg-white p-3 rounded-full shadow-md border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <IoArrowBack className="text-gray-600" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="bg-orange-500 text-white p-3 rounded-full shadow-md hover:bg-orange-600 transition-colors cursor-pointer"
            >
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
            // when window width is >= 1024px
            1024: {
              slidesPerView: 3,
            },
          }}
          className="mySwiper"
        >
          {destinationsData.map((destination, index) => (
            <SwiperSlide key={index}>
              <DestinationCard {...destination} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PopularPlacesSection;