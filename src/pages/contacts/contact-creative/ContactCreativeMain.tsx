
"use client"
import CursorAndBackgroundProvider from '../../../components/provider/CustomCursorProvider';
import AnimationWrapper from '../../../components/shared/Animation/AnimationWrapper';
import ScrollSmoothProvider from '../../../components/provider/ScrollSmoothProvider';
import BackToTop from '../../../components/shared/BackToTop/BackToTop';
import HomeMainHeader from '../../../layouts/headers/HomeMainHeader';
import ContactCreativeHero from '../../../components/contacts/ContactCreativeHero';
import ContactCreativeForm from '../../../components/contacts/ContactCreativeForm';
import HomeMainFooter from '../../../layouts/footers/HomeMainFooter';
import ContactAreaLast from '@/components/contacts/ContactAreaLast';

const ContactCreativeMain = () => {
    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider bgColor='#0e0e0e'>
                {/* Dark background typical for creative pages */}
                <AnimationWrapper>
                    <div id="magic-cursor" className="cursor-bg-red-2">
                        <div id="ball"></div>
                    </div>

                    <BackToTop />
                    <HomeMainHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main>
                                <ContactCreativeHero />
                                <ContactCreativeForm />
                                <ContactAreaLast />
                            </main>
                            <HomeMainFooter />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default ContactCreativeMain;
