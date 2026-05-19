
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png';

const ContactCreativeHero = () => {
    return (
        <div className="contact-creative-hero-area p-relative pt-200 pb-100 bg-black"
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
                backgroundRepeat: 'no-repeat',
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
            }}>
            {/* Grid Background applied via inline style similar to ServiceFourHero */}
            <div className="container container-1230">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="contact-creative-hero-content tp_fade_anim" data-delay=".3">
                            <div className="d-flex align-items-center mb-30">
                                <span className="tp-section-subtitle pre text-white" style={{ opacity: 0.7 }}>PRICING PLANS</span>
                                <span className="ml-10" style={{ width: '60px', height: '1px', backgroundColor: 'rgba(255,255,255,0.3)', display: 'inline-block' }}></span>
                            </div>

                            <h1 className="contact-creative-title text-white mb-40" style={{ fontSize: '120px', fontWeight: 700, lineHeight: '120px', letterSpacing: '-0.04em' }}>
                                Your creative <br />
                                journey starts here
                            </h1>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-5 offset-lg-7">
                        <div className="contact-creative-hero-text tp_fade_anim mb-40" data-delay=".5">
                            <p className="text-white opacity-75 mb-0">
                                {`Let's`} talk about your ideas, challenges, and goals. {`We're`}
                                here to listen, explore, and help shape meaningful digital
                                solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-scroll-down text-center mt-50" style={{ position: 'absolute', bottom: '50px', left: 0, right: 0 }}>
                <div className="container container-1230 h-100 p-relative">
                    <Link href="#contact-form-area" className="d-inline-flex align-items-center text-white text-decoration-none" style={{ position: 'absolute', left: '15px', bottom: 0 }}>
                        <span className="mr-10">Scroll to explore</span>
                        <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 17V1M5 17L1 13M5 17L9 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>

                    <Link href="#" className="d-inline-flex align-items-center text-white text-decoration-none" style={{ position: 'absolute', right: '15px', bottom: 0 }}>
                        <span className="mr-10">See in Map our Office</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ContactCreativeHero;
