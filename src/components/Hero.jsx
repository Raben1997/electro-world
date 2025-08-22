"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero = () => {
  const slides = [
    "https://i.ibb.co/YF3w0yGz/1.png",
    "https://i.ibb.co/CpM6zct4/2.png",
    "https://i.ibb.co/MDLTBJ5R/3.png",
    "https://i.ibb.co/ZpLrLqnB/4.png",
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        className="custom-swiper"
      >
        {slides.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-[500px] object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .custom-swiper .swiper-button-next,
        .custom-swiper .swiper-button-prev {
          background: rgba(37, 99, 235, 0.85);
          backdrop-filter: blur(6px);
          color: #fff;
          width: 50px;
          height: 50px;
          border-radius: 9999px;
          box-shadow: 0 6px 15px rgba(37, 99, 235, 0.4);
          transition: all 0.3s ease;
        }
        .custom-swiper .swiper-button-next:hover,
        .custom-swiper .swiper-button-prev:hover {
          background: #10b981;
          transform: scale(1.1);
          box-shadow: 0 8px 20px rgba(147, 51, 234, 0.5);
        }
        .custom-swiper .swiper-button-next::after,
        .custom-swiper .swiper-button-prev::after {
          font-size: 18px;
          font-weight: bold;
        }

        .custom-swiper .swiper-pagination-bullet {
          background: #e5e7eb;
          opacity: 1;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .custom-swiper .swiper-pagination-bullet-active {
          background: #10b981;
          transform: scale(1.4);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.6);
        }
      `}</style>
    </div>
  );
};

export default Hero;
