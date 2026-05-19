
"use client"
import React, { useEffect, useState } from 'react';
import serviceTabData, { ServiceTabDT } from '@/data/serviceTabData';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

const ServiceTabArea = () => {
    const searchParams = useSearchParams();
    const tabFormUrl = searchParams?.get("tab")

    const [activeTabId, setActiveTabId] = useState<string>(serviceTabData[0].id);

    useEffect(()=>{
        if(tabFormUrl){
            const exists = serviceTabData.some(tab => tab.id === tabFormUrl);
            if(exists){
                setActiveTabId(tabFormUrl)
            }
        }
    },[tabFormUrl])
    
    const activeTab = serviceTabData.find(tab => tab.id === activeTabId) || serviceTabData[0];

    return (
        <div className="tp-service-tab-area pb-120" style={{ backgroundColor: '#0a0a0a', color: '#fff' }}>
            <div className="container container-1230">
                {/* Tabs Navigation */}
                <div className="row">
                    <div className="col-lg-12">
                        <div className="tp-service-tab-nav d-flex justify-content-center mb-100 flex-wrap gap-4">
                            {serviceTabData.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTabId(tab.id)}
                                    className={`tp-service-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                                    style={{
                                        background: activeTabId === tab.id ? '#fff' : 'transparent',
                                        color: activeTabId === tab.id ? '#000' : '#888',
                                        border: '1px solid #333',
                                        borderRadius: '30px',
                                        padding: '10px 30px',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        transition: 'all 0.3s ease',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    {tab.title}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="tp-service-tab-content fade-in-up">
                    <div className="row mb-80">
                        {/* Heading & Intro */}
                        <div className="col-lg-5">
                            <div className="tp-service-tab-info">
                                <span className="mb-20 d-block" style={{ color: '#ffffffff', fontSize: '14px', textTransform: 'uppercase' }}>About Our Project <span style={{ display: 'inline-block', width: '50px', height: '1px', backgroundColor: '#333', verticalAlign: 'middle', marginLeft: '10px' }}></span></span>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <h3 className="tp-service-tab-heading mb-50" style={{ fontSize: '32px', lineHeight: '1.4', fontWeight: 500, color: '#fff' }}>
                                {activeTab.heading}
                            </h3>
                            <div className="row">
                                <div className="col-md-6">
                                    <ul className="tp-service-tab-list" style={{ listStyle: 'none', padding: 0 }}>
                                        {activeTab.features.col1.map((feature, i) => (
                                            <li key={i} className="mb-2" style={{ fontSize: '16px', color: '#ffffffff' }}>• {feature}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <ul className="tp-service-tab-list" style={{ listStyle: 'none', padding: 0 }}>
                                        {activeTab.features.col2.map((feature, i) => (
                                            <li key={i} className="mb-2" style={{ fontSize: '16px', color: '#ffffffff' }}>• {feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Images */}
                    <div className="row mb-80">
                        {activeTab.images.map((img, i) => (
                            <div className="col-md-6 mb-30" key={i}>
                                <div className="tp-service-tab-img" style={{ height: '400px', width: '100%', position: 'relative', overflow: 'hidden', backgroundColor: '#222' }}>
                                    <Image src={img} alt="service" fill style={{ objectFit: 'cover' }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Description & Process */}
                    {/* Bottom Description & Process */}
                    <div className="row mb-60">
                        <div className="col-lg-8">
                            <h4 className="mb-40" style={{ fontSize: '36px', fontWeight: 600, lineHeight: '1.3', color: '#fff' }}>
                                {activeTab.bottomDescription}
                            </h4>
                        </div>
                    </div>
                    <div className="row">
                        {activeTab.process.map((step) => (
                            <div className="col-lg-4 col-md-6 mb-40 process-item" key={step.id}>
                                <div className="tp-service-tab-process">
                                    <span style={{ display: 'block', fontSize: '18px', marginBottom: '15px', fontWeight: 600, color: '#fff' }}>0{step.id}. {step.title}</span>
                                    <p style={{ fontSize: '14px', color: '#aaa', lineHeight: '1.6' }}>
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceTabArea;
