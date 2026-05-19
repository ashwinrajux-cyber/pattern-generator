"use client"
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';
import BreadcurmbTwo from '@/components/breadcurmb/BreadcurmbTwo';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import CaseStudyBreadCrumb from '@/components/breadcurmb/CaseStudyBreadCrumb';
import CaseStudyGrid from '@/components/case-study/CaseStudyGrid';
import { useState } from 'react';

const CaseStudyArchive = () => {
    const [activeTab, setActiveTab] = useState("all");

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
                                <CaseStudyBreadCrumb
                                    activeTab={activeTab}
                                    setActiveTab={setActiveTab}
                                />
                                <CaseStudyGrid activeTab={activeTab} />
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    )
}

export default CaseStudyArchive
