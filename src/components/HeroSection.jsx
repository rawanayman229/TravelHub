import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import australiaImg from "../assets/australia.jpg";
import switzerlandImg from "../assets/switzer.jpg";
import japanImg from "../assets/japan.jpg";
import italyImg from "../assets/italy.jpg";

// MockData for Slides
const slidesData = [
{
    image: australiaImg,
    title: "Australia",
    subtitle: "Pixel perfect design with awesome contents",
},
{
    image: switzerlandImg,
    title: "Switzerland",
    subtitle: "Explore the majestic Alps and serene lakes",
},
{
    image: japanImg,
    title: "Japan",
    subtitle: "Discover a land of ancient traditions and modern marvels",
},
{
    image: italyImg,
    title: "Italy",
    subtitle: "Experience the stunning beauty of the Amalfi Coast",
},
];

const HeroSection = () => {
return (
    <div className="h-screen w-full">
    <Swiper
        modules={[Navigation, Autoplay, EffectFade]}
        navigation={true}
        loop={true}
        autoplay={{
        delay: 5000,
        disableOnInteraction: false,
        }}
        effect={"fade"}
        className="mySwiper h-full"
    >
        {slidesData.map((slide, index) => (
        <SwiperSlide key={index}>
            <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}>

              {/* Dark Layer */}
            <div className="absolute inset-0 bg-black opacity-50"></div>

              {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-4">
                <h1
                className="text-5xl md:text-9xl font-bold"
                style={{ fontFamily: "'Dancing Script', cursive" }}>
                {slide.title}
                </h1>
                <p className="text-lg md:text-xl mt-4 mb-10 max-w-lg">
                {slide.subtitle}
                </p>
                <button className="bg-orange-500 hover:bg-transparent hover:border-1 hover:border-orange-500 text-white font-semibold py-3 px-8 rounded-md transition-colors cursor-pointer">
                Book Now
                </button>
            </div>
            </div>
        </SwiperSlide>
        ))}
    </Swiper>
    </div>
);
};

export default HeroSection;
