"use client"

// Import Swiper components and Autoplay, FreeMode module
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

// Slide data array
const slideData = [
  "Lifetime Update",
  "Branding",
  "Consulting",
  "SEO Agency",
  "IT Company",
  "Development",
  "IT Company",
  "Business Growth",
  "Digital Solution",
  "Strategy",
  "Digital Agency",
  "UI Design",
  "Lifetime Update",
  "Branding",
  "Consulting",
  "SEO Agency",
  "IT Company",
  "Development",
  "Business Growth",
  "Digital Solution",
  "Strategy",
  "Digital Agency",
  "UI Design"
];

const HomeMainTextSlider = (
  {
    bgColor = "red-bg-2",
    titleCls = "tp-text-slide-title"
  }) => {
  return (
    <div className="tp-text-slide-area">
      <div className={`tp-text-slide-wrapper ${bgColor}`} style={{ backgroundColor: "#0C1A2D" }}>
        <Swiper
          className="tp-text-slide-active slide-transtion"
          loop={true}
          freeMode={true}
          slidesPerView="auto"
          spaceBetween={30}
          centeredSlides={true}
          allowTouchMove={false}
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, FreeMode]}
        >
          {slideData.map((title, index) => (
            <SwiperSlide key={index}>
              <div className="tp-text-slide-item">
                <span className={titleCls}>{title}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HomeMainTextSlider;