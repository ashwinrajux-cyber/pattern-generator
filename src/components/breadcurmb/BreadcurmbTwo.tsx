
import { ArrowBlueLine, ArrowCaseStudy, ArrowCaseStudycard, ArrowTwentyThree } from '@/svg/ArrowIcons';
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png'

const BreadcurmbTwo = () => {
    return (
        <div className="tp-breadcrumb-area tp-breadcrumb-ptb" style={{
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
            <div className="container container-1430">
                <div className="row justify-content-center">
                    <div className="col-xl-12">
                        <div className="tp-portfolio-inner-box pb-100">
                            <div className="tp-portfolio-heading pb-30 d-flex p-relative tp_fade_anim">
                                <span className="tp-section-subtitle pre orange-color tp_fade_anim mr-95">Portfolio {" "} <ArrowBlueLine /></span>
                                <h3 className="tp-blog-title fs-100 tp_fade_anim">We Make<br /> Digital Beautiful</h3>
                            </div>
                            <div className="tp-portfolio-inner-tab-wrap">
                                <nav>
                                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                                        <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">All Projects</button>
                                        <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile" aria-selected="false">Branding & Social Media</button>
                                        <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact" aria-selected="false">Digital Marketing & SEO</button>
                                        <button className="nav-link" id="nav-four-tab" data-bs-toggle="tab" data-bs-target="#nav-four" type="button" role="tab" aria-controls="nav-four" aria-selected="false">UIUX</button>
                                        <button className="nav-link" id="nav-five-tab" data-bs-toggle="tab" data-bs-target="#nav-five" type="button" role="tab" aria-controls="nav-five" aria-selected="false">Website Development & Design</button>
                                        <button className="nav-link" id="nav-six-tab" data-bs-toggle="tab" data-bs-target="#nav-six" type="button" role="tab" aria-controls="nav-six" aria-selected="false">Mobile App Development</button>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BreadcurmbTwo;