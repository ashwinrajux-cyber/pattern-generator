import { CareerShape } from '@/svg/HeroShape';
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png'

const ServiceFourHero = () => {
    return (
        <div className="tp-service-4-area tp-service-4-border p-relative bg-black" 
        style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgba(0,0,0,0.2) 0%,
        rgba(0,0,0,0.6) 60%,
        rgba(0,0,0,1) 100%
      ),
      url(${heroBg.src})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}>
            <div className="service-shape-style">
                <span><CareerShape /></span>
            </div>
            <div className="container container-1320">
                <div className="ar-about-us-4-hero-ptb">
                    <div className="row">
                        <div className="col-lg-7">
                            <div className="tp-service-hero-title-box tp_fade_anim z-index-1" data-delay=".3">
                                <h3 className="tp-service-4-title text-white">We Provide Smart <br /> Solutions.</h3>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="tp-service-4-text pt-150 tp_fade_anim z-index-1" data-delay=".5">
                                <p>We craft digital experiences that engage, <br /> convert, and grow your business. From strategy to <br />
                                    execution, our services are designed to deliver <br /> real impact.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceFourHero;