
"use client"
import React from 'react';
import ServiceTabBanner from './ServiceTabBanner';
import ServiceTabArea from './ServiceTabArea';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';

const ServiceTabMain = () => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    <div id="magic-cursor" className='cursor-white-bg'>
                        <div id="ball"></div>
                    </div>

                    {/* Global Components */}
                    <BackToTop />
                    <HomeMainHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main style={{ backgroundColor: '#0a0a0a' }}>
                                <ServiceTabBanner />
                                <ServiceTabArea />
                            </main>
                            <HomeMainFooter bgColor="#1b1b1d" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default ServiceTabMain;
