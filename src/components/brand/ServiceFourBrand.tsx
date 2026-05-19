
"use client"
import { brandMarqueeSwiperParams } from '@/constants/swiper';
import { Swiper, SwiperSlide } from "swiper/react";

const ServiceFourBrand = () => {
    const brandItems = [
        "Branding Strategy",
        "Logo & Product Designing",
        "Digital Branding",
        "Branding Materials",
        "Brand Management",
        "Brand Marketing",
    ];

    return (
        <div className="tp-brand-area pt-160  gap-10">
            {/* First Brand Slider */}
            <div className="tp-brand-wrapper green-regular-bg z-index-1" style={{ backgroundColor: "#11B7DA" }}>
                <Swiper
                    {...brandMarqueeSwiperParams}
                    className="tp-brand-active fix"
                >
                    {brandItems.map((item, index) => (
                        <SwiperSlide key={`first-${index}`}>
                            <div className="tp-brand-item text-black">
                                <span className="tp-brand-title">{item}</span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Second Brand Slider (RTL) */}
            <div className="tp-brand-wrapper tp-brand-style-2" style={{ backgroundColor: "#0C1A2D" }}>
                <Swiper
                    {...brandMarqueeSwiperParams}
                    className="tp-brand-active fix"
                    dir="rtl"
                >
                    {brandItems.map((item, index) => (
                        <SwiperSlide key={`second-${index}`} >
                            <div className="tp-brand-item text-white">
                                <span className="tp-brand-title">{item}</span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default ServiceFourBrand;