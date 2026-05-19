"use client";
import aboutThumb1 from '../../../public/assets/img/about-us/image_05.png';
import aboutThumb2 from '../../../public/assets/img/about-us/image_03.png';
import aboutThumb3 from '../../../public/assets/img/about-us/image_06.png';
import aboutUsThumb from '../../../public/assets/img/about-us/Frame-1321317471.png';
import aboutUsThum4 from '../../../public/assets/img/about-us/image_7.png'
import { CrpIcon } from '@/svg/ServiesIcons';
import { ArrowSvg } from '@/svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface IAboutModernSuccess {
    bgColor?: string;
    spacingCls?: string;
}

const AboutModernSuccess: React.FC<IAboutModernSuccess> = ({ bgColor = "#1B1B1D", spacingCls = "" }) => {
    return (
        <div className={`crp-success-area ${spacingCls} p-relative`} style={{backgroundColor:"black"}}>
            <div className="container-fluid p-0">
                <div className="row gx-10">
                    <div className="col-xl-6">
                        <div className="row gx-10">
                            <div className="col-xl-6 col-lg-6 col-md-6 mb-10">
                                <div className="crp-success-item about-us p-relative" style={{backgroundImage: `url(${aboutUsThumb.src})`,backgroundPosition:'center',backgroundSize:'cover',paddingBottom:'40px' }}>
                                    <div className="crp-about-us-item-wrap">
                                        <div className="crp-about-us-item-icon">
                                            <span style={{backgroundColor:'#FFFFFF1A'}}><CrpIcon /></span>
                                        </div>
                                        <h4 className="crp-about-us-item-title">Unique and <br />
                                            New Business Tips</h4>
                                        <div className="crp-about-us-item-btn-box">
                                            <span>42k people</span>
                                            <Link href="#"><span>Explore <ArrowSvg /></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-6 mb-10">
                                <div className="crp-success-item">
                                    <div className="crp-success-img anim-zoomin-wrap">
                                        <Image className="w-100 anim-zoomin" src={aboutThumb2} alt="about thumb" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-6 mb-10">
                                <div className="crp-success-item about-us">
                                    <div className="crp-success-video anim-zoomin-wrap">
                                        <img src={aboutUsThum4.src} height={475}  alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-6 mb-10">
                                <div className="crp-success-item about-us-img p-relative" style={{ backgroundColor: "#1B1B1D" }}>
                                    <div className="crp-about-us-item-img">
                                        <Image src={aboutThumb3} alt="abut thumb" height={475} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="crp-success-about-us-big-img anim-zoomin-wrap">
                <Image className="w-100 anim-zoomin" src={aboutThumb1} alt="about thumb" />
            </div>
        </div>
    );
};

export default AboutModernSuccess;