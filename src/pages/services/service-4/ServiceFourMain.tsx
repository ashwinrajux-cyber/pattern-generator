import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import DigitalMarketingBrandTwo from '@/components/brand/DigitalMarketingBrandTwo';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';
import ServiceProcessArea from '@/components/process/ServiceProcessArea';
import ServiceFourHero from '@/components/hero-banner/ServiceFourHero';
import ServiceFourBanner from '@/components/banner/ServiceFourBanner';
import InnerServiceFour from '@/components/service/InnerServiceFour';
import ServiceSolution from '@/components/service/ServiceSolution';
import ServiceFourBrand from '@/components/brand/ServiceFourBrand';
import ServicePricing from '@/components/price-area/ServicePricing';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import CaseStudy from './CaseStudy';


const ServiceFourMain = () => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    <div id="magic-cursor" className="cursor-white-bg">
                        <div id="ball"></div>
                    </div>

                    {/* Global Components */}
                    <BackToTop />
                    <HomeMainHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main>
                                <ServiceFourHero />
                                <ServiceFourBanner />
                                <ServiceSolution />
                                <div className="container-fluid bg-black">
                                    <CaseStudy />
                                    <ServiceFourBrand />
                                </div>
                                <ServiceProcessArea />
                                <DigitalMarketingBrandTwo />
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default ServiceFourMain;