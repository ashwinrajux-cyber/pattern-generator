import { ArrowBlueLine, ArrowTwentyThree } from '@/svg/ArrowIcons';
import heroBg from '../../../public/assets/img/home-02/hero/Grid.png'


interface CaseStudyBreadCrumbProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const CaseStudyBreadCrumb = ({ activeTab, setActiveTab }: CaseStudyBreadCrumbProps) => {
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
                                <span className="tp-section-subtitle pre orange-color tp_fade_anim mr-95">Case Study {" "} <ArrowBlueLine /> </span>
                                <h3 className="tp-blog-title fs-100 tp_fade_anim">Where Strategy Meets<br /> Beautiful Design</h3>
                            </div>
                            <div className="tp-portfolio-inner-tab-wrap">
                                <nav>
                                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                                        <button
                                            className={`nav-link ${activeTab === 'all' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('all')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'all'}
                                        >
                                            All Projects
                                        </button>
                                        <button
                                            className={`nav-link ${activeTab === 'marketing' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('marketing')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'marketing'}
                                        >
                                            Marketing
                                        </button>
                                        <button
                                            className={`nav-link ${activeTab === 'agency' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('agency')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'agency'}
                                        >
                                            Agency
                                        </button>
                                        <button
                                            className={`nav-link ${activeTab === 'branding' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('branding')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'branding'}
                                        >
                                            Branding
                                        </button>
                                        <button
                                            className={`nav-link ${activeTab === 'design' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('design')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'design'}
                                        >
                                            Design
                                        </button>
                                        <button
                                            className={`nav-link ${activeTab === 'development' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('development')}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTab === 'development'}
                                        >
                                            Development
                                        </button>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CaseStudyBreadCrumb
