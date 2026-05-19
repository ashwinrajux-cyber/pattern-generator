
"use client";

import React from 'react';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import { CaseStudy } from '@/utils/wordpress-casestudy/wordpressSingle';
import '@/app/case-study/[slug]/style.scss';

interface CaseStudyDetailsProps {
    caseStudy: CaseStudy;
}

const CaseStudyDetails = ({ caseStudy }: CaseStudyDetailsProps) => {

    if (!caseStudy) {
        return (
            <div className="container pt-120 pb-120 text-center">
                <h2>Case Study Not Found or Loading Error</h2>
                <p>Please check the URL or try again later.</p>
            </div>
        );
    }

    const bannerImage = caseStudy._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const categories = caseStudy._embedded?.['wp:term']?.[0]?.map(term => term.name).join(', ');

    // Fallback or placeholder for gallery if not present
    // Using features image 3 times as placeholder if no specific gallery field
    const galleryImages = [
        bannerImage,
        bannerImage,
        bannerImage
    ].filter(Boolean);


    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    <div id="magic-cursor" className='cursor-white-bg'>
                        <div id="ball"></div>
                    </div>

                    <BackToTop />
                    <HomeMainHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main className="case-study-single">
                                {/* Hero Section */}
                                <section className="cs-hero">
                                    <div className="container container-1430 pt-230px">
                                        <div className="row justify-content-center">
                                            <div className="col-xl-10">
                                                <h1 className="text-white text-capitalize">
                                                    {caseStudy.slug.replace(/-/g, ' ')}
                                                </h1>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="row justify-content-center">
                                        <div className="col-12">
                                            <div className="hero-banner tp_fade_anim">
                                                {bannerImage ? (
                                                    <img src={bannerImage} alt={caseStudy.title.rendered} />
                                                ) : (
                                                    <div style={{ height: '500px', background: '#333' }}>Image Not Found</div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Info Grid */}
                                <section className="cs-info-grid tp_fade_anim">
                                    <div className="container container-1200">
                                        <div className="row" style={{ display: 'flex', justifyContent: "space-between" }}>
                                            <div className="col-md-4 info-col">
                                                <h3>Industry</h3>
                                                <p>{categories || 'N/A'}</p>
                                            </div>
                                            <div className="col-md-4 info-col">
                                                <h3>Services We Provide</h3>
                                                {caseStudy.services && caseStudy.services.length > 0 ? (
                                                    <ul>
                                                        {caseStudy.services.map((service, index) => (
                                                            <li key={index}>{service}</li>
                                                        ))}
                                                    </ul>
                                                ) : <p className="text-secondary">N/A</p>}
                                            </div>
                                            {/* Add more info columns if needed, matching design spacing */}
                                        </div>
                                    </div>
                                </section>

                                {/* Context & Challenges */}
                                <section className="cs-context-challenges section-spacing">
                                    <div className="container container-1200">
                                        <div className="row gap-50">
                                            <div className="col-lg-6 mb-5 mb-lg-0 tp_fade_anim">
                                                <h3>Context</h3>
                                                <div dangerouslySetInnerHTML={{ __html: caseStudy.context || '<p>No context provided.</p>' }} />
                                            </div>
                                            <div className="col-lg-6 tp_fade_anim">
                                                <h3>Challenges</h3>
                                                <div dangerouslySetInnerHTML={{ __html: caseStudy.challenges || '<p>No challenges listed.</p>' }} />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Gallery */}
                                <section className="cs-gallery-section section-spacing">
                                    <div className="container-fluid">
                                        <div className="cs-gallery">
                                            {galleryImages.map((img, index) => (
                                                <div key={index} className="gallery-item tp_fade_anim">
                                                    <img src={img as string} alt={`Gallery ${index}`} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {/* Process & Impact */}
                                <section className="cs-process-impact section-spacing">
                                    <div className="container container-1200">
                                        <div className="row">
                                            <div className="col-lg-6 mb-5 mb-lg-0 tp_fade_anim">
                                                <h3>Process</h3>
                                                <div dangerouslySetInnerHTML={{ __html: caseStudy.process || '<p>No process details.</p>' }} />
                                            </div>
                                            <div className="col-lg-6 tp_fade_anim">
                                                <h3>Impact</h3>
                                                <div dangerouslySetInnerHTML={{ __html: caseStudy.impact || '<p>No impact details.</p>' }} />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default CaseStudyDetails;
