
import React from 'react';
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png';
import { ArrowTwenty } from '@/svg/ArrowIcons';

const ServiceTabBanner = () => {
    return (
        <div className="ar-hero-area p-relative"
            style={{
                backgroundImage: `
                  linear-gradient(
                    to bottom,
                    rgba(0,0,0,0) 0%,
                    rgba(0,0,0,0.6) 70%,
                    rgba(0,0,0,1) 100%
                  ),
                  url(${heroBg.src})
                `,
                backgroundColor: 'black',
                paddingTop: '200px',
                paddingBottom: '100px',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}>
            <div className="container container-1230">
                <div className="row align-items-center">
                    <div className="col-md-4">
                        <div className="tp-service-tab-banner-content position-relative">
                            <span className="tp-section-subtitle-3 d-inline-block d-flex align-items-center" style={{ color: '#11B7DA', textTransform: 'uppercase', fontSize: '14px', fontWeight: 600 }}>
                                <span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#11B7DA', borderRadius: '50%', marginRight: '10px' }}></span> Our Services
                                <span style={{ marginLeft: '10px', display: 'flex' }}>
                                    <ArrowTwenty color="#11B7DA" />
                                </span>
                            </span>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="tp-service-tab-banner-content position-relative text-end">
                            <h2 className="tp-section-title-3" style={{ color: '#fff', fontSize: '80px', lineHeight: '1.2', fontWeight: 600, maxWidth: '100%' }}>
                                We Make Digitally <br /> Beautiful Designs
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceTabBanner;
