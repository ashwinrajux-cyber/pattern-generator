import DesignStudioTextAreaTwo from '@/components/text-slider/DesignStudioTextAreaTwo';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AboutModernSuccess from '@/components/success-area/AboutModernSuccess';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import AboutModernHero from '@/components/hero-banner/AboutModernHero';
import AboutModernBanner from '@/components/banner/AboutModernBanner';
import DesignStudioBrand from '@/components/brand/DesignStudioBrand';
import DesignStudioFooter from '@/layouts/footers/DesignStudioFooter';
import ProjectCounter from '@/components/counter/ProjectCounter';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import DesignStudioTeam from '@/components/team/DesignStudioTeam';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import AboutModernMoving from '@/components/about/AboutModernMoving';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';

const ServiceThreeMain = () => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    <div id="magic-cursor">
                        <div id="ball"></div>
                    </div>
                    {/* Global Components */}
                    <BackToTop />
                    <HomeMainHeader />
                    {/* <CommonHeader /> */}
                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main>
                                <AboutModernHero heroTitle='Our Studio' />
                                <AboutModernMoving />
                                <DesignStudioTextAreaTwo spacingCls="pt-20" />
                                <AboutModernSuccess />
                                <div className="des-project-area pt-140 pb-120 bg-black">
                                    <ProjectCounter spacingCls="" />
                                </div>
                                <DesignStudioBrand />
                                <DesignStudioTeam />
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default ServiceThreeMain;