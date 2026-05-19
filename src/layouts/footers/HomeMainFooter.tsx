import HomeFooterCopyright from "./subComponents/HomeFooterCopyright";
import { FooterSocialIcons } from "./subComponents/FooterSocialIcons";
import Link from 'next/link';
import React from 'react';

interface IHomeMainFooter {
    bgColor?: string;
    buttonCls?: string;
    quikLinkCls?: string;
    socialBtnCls?: string
}

const HomeMainFooter: React.FC<IHomeMainFooter> = ({ bgColor, buttonCls, quikLinkCls = "footer-main", socialBtnCls = "" }) => {
    return (
        <>
            <div className={`tp-footer-area ${buttonCls} pb-35 pt-160`} style={{ backgroundColor: bgColor, color: "white" }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-4 col-lg-4">
                            <div className="tp-footer-widget tp-footer-col-1 pb-40 tp_fade_anim" data-delay=".3">
                                <h4 className="tp-footer-widget-title" style={{ color: "white" }}>Helping <br /> start-ups scale & grow.</h4>
                                {/* footer social icons */}
                                <FooterSocialIcons className={`tp-footer-widget-social ${socialBtnCls}`} />
                            </div>
                        </div>
                        <div className="col-xl-5 col-lg-4 col-md-6">
                            <div className={`tp-footer-widget ${quikLinkCls} tp-footer-col-2 pb-40 tp_fade_anim`} data-delay=".5">
                                <h4 className="tp-footer-widget-title-sm pre mb-25" style={{ color: "white" }}>Quick links</h4>
                                <div className="tp-footer-widget-menu">
                                    <ul>
                                        <li><Link href="/" >Home</Link></li>{" "}
                                        <li><Link href="#" >About</Link></li>{" "}
                                        <li><Link href="#" >Services</Link></li>{" "}
                                        <li><Link href="#" >Works</Link></li>{" "}
                                        <li><Link href="#" >Case study</Link></li>{" "}
                                        <li><Link href="#" >Blog</Link></li>{" "}
                                        <li><Link href="#" >Contact Us</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="tp-footer-widget tp-footer-col-3 pb-40 mb-30 tp_fade_anim" data-delay=".7">
                                <h4 className="tp-footer-widget-title-sm pre mb-20" style={{ color: "white" }}>Contact</h4>
                                <div className="tp-footer-widget-info">
                                    <p style={{ color: "white", marginBottom: "5px" }}>General : <Link href="mailto:info@aproitsolutions.com" style={{ color: "white" }}>info@aproitsolutions.com</Link></p>
                                    <p style={{ color: "white", marginBottom: "5px" }}>Careers : <Link href="mailto:hr@aproitsolutions.in" style={{ color: "white" }}>hr@aproitsolutions.in</Link></p>
                                    <p style={{ color: "white", marginBottom: "5px" }}>Enquiry : <Link href="mailto:sales@aproitsolutions.in" style={{ color: "white" }}>sales@aproitsolutions.in</Link></p>
                                    <p style={{ color: "white", marginBottom: "5px" }}>Phone : <Link href="tel:+916238683058" style={{ color: "white" }}>+91 6238 683 058</Link></p>
                                </div>
                                <div className="tp-footer-widget-info">
                                    <p style={{ color: "white" }}>
                                        Address : 1st Floor Indeevaram, 1A-5, <br />
                                        Koratty Infopark, Thrissur, Koratty, <br />
                                        Kerala 680308
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* footer copyright */}
            <HomeFooterCopyright bgColor={bgColor} />
        </>
    );
};

export default HomeMainFooter;