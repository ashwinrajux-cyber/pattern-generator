import Link from 'next/link';
import { ArrowFourteen } from '@/svg';

const AboutStartupHero = () => {
    return (
        <div className="st-hero-area st-hero-ptb tp-bounce-trigger p-relative" style={{ paddingTop: '180px', paddingBottom: '100px' }}>
            <div className="st-hero-border">
                <div className="tp-border-line-wrap">
                    <div className="tp-border-line"></div>
                    <div className="tp-border-line line-2"></div>
                    <div className="tp-border-line line-3"></div>
                    <div className="tp-border-line line-4"></div>
                </div>
            </div>

            <div className="container container-1320">
                <div className="row justify-content-center">
                    <div className="col-xl-12">
                        <div className="st-hero-heading-box mb-50 z-index-1 text-center">
                            <h1 className="st-hero-title tp-text-revel-anim" style={{ fontSize: '120px', lineHeight: '1', marginBottom: '30px' }}>
                                OUR STUDIO
                            </h1>
                            <span className="tp-section-subtitle st text-center mb-40" style={{ display: 'block', textTransform: 'none', fontSize: '18px', fontWeight: '400', letterSpacing: '0' }}>Best-in-class digital solutions for teams, <br /> brands, and businesses everywhere.</span>

                            <div className="d-flex justify-content-between align-items-center w-100 px-5 mt-60" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                                <div className="text-start">
                                    <span style={{ color: '#fff', fontSize: '18px', fontWeight: '600' }}>(03) Offices</span>
                                </div>
                                <div className="text-end">
                                    <div className="st-hero-btn tp-bounce">
                                        <Link href="/portfolio">
                                            <span className="st-hero-btn-text">Explore Our Projects</span>
                                            <span className="st-hero-btn-svg">
                                                <ArrowFourteen />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutStartupHero;
