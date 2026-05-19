"use client"
import serviceThumb from '../../../public/assets/img/service/img.png';
import {useState} from 'react'
import { useVideoModal } from '@/provider/VideoProvider';
import { ServiceShapeIcon } from '@/svg/ServiesIcons';
import { VideoPlayIcon } from '@/svg';
import Image from 'next/image';
import { ArrowCaseStudy, ArrowTwentyOne } from '@/svg/ArrowIcons';
import '../../../public/assets/scss/layout/pages/_caseStudy.scss'
const ServiceProcessArea = () => {
    const processTabs = [
        {
            id:1,
            step:"01",
            title:"Discovering the Problem",
            description:"We begin by understanding goals, challenges, and opportunities—laying the foundation for effective solutions.",
            image:serviceThumb
        },
        {
            id:2,
            step:"02",
            title:"Strategy & Planning",
            description:"We create a clear strategy and roadmap that aligns business objectives with user needs.",
            image:serviceThumb
        },
        {
            id:3,
            step:"03",
            title:" Design & Development",
            description:"Our team designs and develops scalable, high-performance digital experiences.",
            image:serviceThumb
        }
    ]

    const [activeTab,setActiveTab] = useState(0);
    const activeItem = processTabs[activeTab]

    return (
        <div className="tp-service-4-process-ptb pt-140 pb-140 bg-black">
            <div className="container container-1230">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="dgm-service-title-box service-4-heading z-index-1 mb-60">
                            <div className="container">
                            <div className="container-heading">
                            <div className="subtitle tp_fade_anim">
                               <p>Articles</p>
                            </div>
                            </div>
                            </div>
                            <h4 className="tp-section-title-grotesk text-black tp_fade_anim text-white pt-28" data-delay=".5">
                                We think out of the box <br />
                                and follow the working
                                <br />
                                process
                            </h4>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-5">
                        <div className="tp-service-4-process-wrap">
                            {processTabs.map((item,index)=>(

                            <div className={`tp-service-4-process-list ${activeTab === index ? "active" : ""}`} onClick={()=>setActiveTab(index)} key={index} >
                                <span className='text-white'>{item.step}</span>
                                <div>
                                    <p>{item.title}</p>
                                    <h6 className='text-white'>View Details <ArrowTwentyOne /></h6>
                                </div>
                                
                            </div>

                            ))}
                            
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="tp-service-4-process-wrapper pl-70 p-relative">
                            <p className=" mb-50">{activeItem.description}</p>
                            <div className="tp-service-4-process-thumb fix ">
                                <div  >
                                    <Image style={{height:'auto'}}  src={activeItem.image} alt="service thumb" />
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ServiceProcessArea;