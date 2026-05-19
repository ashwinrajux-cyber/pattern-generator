
"use client"
import React from 'react';
import PortfolioDetailsBrandOverview from '@/components/brand/PortfolioDetailsBrandOverview';
import PortfolioDetailsThumbSlider from '@/components/thumb/PortfolioDetailsThumbSlider';
import PortfoliDetailsGalleryBanner from '@/components/banner/PortfoliDetailsGalleryBanner';
import PortfolioDetailsTwoArea from '@/components/portfolio/PortfolioDetailsTwoArea';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import PrevNextArrow from '@/svg/PrevNextArrow';
import Link from 'next/link';
import { PortfolioDT } from '@/data/portfolioData';

type Props = {
    portfolioItem: PortfolioDT;
    prevItem: PortfolioDT | null;
    nextItem: PortfolioDT | null;
}

const PortfolioDetailsClient = ({ portfolioItem, prevItem, nextItem }: Props) => {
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
                            {/* Main Content Sections */}
                            <main>
                                <PortfolioDetailsTwoArea item={portfolioItem} />
                                <PortfoliDetailsGalleryBanner image={portfolioItem.image} />
                                <PortfolioDetailsBrandOverview brandOverview={portfolioItem.brandOverview} />
                                <PortfolioDetailsThumbSlider images={portfolioItem.sliderImages} />

                                {/* portfolio details np start */}
                                <div className="tp-pd-2-np-ptb pb-120">
                                    <div className="container container-1230">
                                        <div className="row">
                                            <div className="col-lg-12">
                                                <div className="tp-pd-2-np-content d-flex justify-content-center align-items-center flex-wrap">
                                                    {prevItem && (
                                                        <div className="tp_fade_anim" data-delay=".3" data-fade-from="top" data-ease="bounce">
                                                            <Link href={prevItem?.link || '#'}><span><PrevNextArrow direction='left' /></span> Prev Work</Link>
                                                        </div>
                                                    )}
                                                    {/* Add spacer or check logic if both exist */}
                                                    {prevItem && nextItem && <span style={{ width: '20px' }}></span>}

                                                    {nextItem && (
                                                        <div className="tp_fade_anim" data-delay=".5" data-fade-from="top" data-ease="bounce">
                                                            <Link href={nextItem?.link || '#'}>Next Work <span><PrevNextArrow direction='right' /></span></Link>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default PortfolioDetailsClient;
