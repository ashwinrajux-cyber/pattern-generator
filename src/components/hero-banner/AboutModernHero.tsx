"use client"
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png';
import avaterImg from '../../../public/assets/img/home-02/hero/Avatar Image.png';
import avaterImg1 from '../../../public/assets/img/home-02/hero/Avatar Image (1).png';
import avaterImg2 from '../../../public/assets/img/home-02/hero/Avatar Image (2).png';
import avaterImg3 from '../../../public/assets/img/home-02/hero/Avatar Image (3).png';
import { useTextAnimation } from '@/hooks/useTextAnimations';
import { ArrowTwentyEight } from '@/svg/ArrowIcons';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const AboutModernHero = ({ heroTitle = "Our Studio" }) => {
    const headingRef = useRef<HTMLHeadingElement>(null);
    useTextAnimation(headingRef);

    return (
        <div className="tp-hero-2-wrapper" style={{backgroundColor:'black'}}>
            <div
  className="tp-about-us-area include-bg pt-180 pb-150"
  style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgba(0,0,0,0.2) 0%,
        rgba(0,0,0,0.6) 60%,
        rgba(0,0,0,1) 100%
      ),
      url(${heroBg.src})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}
>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="tp-hero-2-content text-center mb-25">
                                <span className="tp-hero-2-subtitle tp_fade_anim" data-delay=".3">
                                    Best-in-class digital solutions for teams, <br /> brands, and businesses everywhere.
                                </span>
                                <h1 ref={headingRef} className="tp-hero-2-title about-us tp_fade_anim text-scale-anim" data-delay=".5">{heroTitle}</h1>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="tp-hero-2-avater-box d-flex align-items-center justify-content-center justify-content-md tp_fade_anim" data-delay=".7">
                                <div className="tp-hero-2-avater">
                                    <Image src={avaterImg3} alt="avater image" />
                                    <Image src={avaterImg2} alt="avater image" />
                                    <Image src={avaterImg1} alt="avater image" />
                                    <Image src={avaterImg} alt="avater image" />
                                </div>
                                <div className="tp-hero-2-avater-content">
                                    <h4>2500+</h4>
                                    <span>Engaged and counting</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="tp-hero-2-btn-box tp-light-bg-btn text-center text-md-end tp_fade_anim" data-delay=".7">
                                <Link className="tp-btn-border" href="/portfolio-details-creative-slider-light">
                                    Explore Our Projects {" "}
                                    <span>
                                        <ArrowTwentyEight />
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutModernHero;