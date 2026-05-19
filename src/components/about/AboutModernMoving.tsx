import { ArrowTwentyTwo } from '@/svg/ArrowIcons';

const AboutModernMoving = () => {
    return (
        <div className="des-about-2-area pb-150 bg-black">
            <div className="container container-1230">
                <div className="row justify-content-center">
                    <div className="col-xl-12">
                        <div className="des-text-about-us-wrap p-relative text-center">
                            <div className="des-text-shape d-flex justify-content-center align-items-center">
                                <span className="shape-1">
                                    <ArrowTwentyTwo direction='left' />
                                </span>
                                <h4 className="des-text-title text-white bg-black">Our Vision</h4>
                                <span className="shape-2">
                                    <ArrowTwentyTwo direction='right' />
                                </span>
                            </div>
                        </div>
                        <div className="des-about-text text-center">
                            <p className='text-white'>
                               Our vision is to be a <span>globally recognized leader</span> in crafting exceptional <span>branding, web solutions, and digital marketing strategies</span>. We aim to<span> continuously evolve and expand our expertise </span>while nurturing long-lasting relationships with our clients.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutModernMoving;