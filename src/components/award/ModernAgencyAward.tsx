import awardOne from '../../../public/assets/img/home-01/award/award-1.png';
import awardTwo from '../../../public/assets/img/home-01/award/award-2.png';
import awardThree from '../../../public/assets/img/home-01/award/award-3.png';
import noiseBg from "../../../public/assets/img/home-01/testimonial/noise.png"
import AwardItem from './subComponents/AwardItem';
import Image from 'next/image';

const ModernAgencyAward = () => {
    return (
        <div className="tp-award-area tp-award-bg" style={{ backgroundImage: `url(${noiseBg.src})`, backgroundColor: "#0C1A2D", marginBottom: "100px" }}>
            <div className="container container-1230">
                <div className="row justify-content-center">
                    <div className="col-xl-7">
                        <div className="tp-award-top-wrap mb-160">
                            <div className="row">
                                <div className="col-md-4 mb-30">
                                    <div className="tp-award-img text-center">
                                        <span style={{ color: "#a0a0a0", fontSize: "16px" }}>June 14, 2024</span>
                                    </div>
                                </div>
                                <div className="col-md-4 mb-30">
                                    <div className="tp-award-img text-center">
                                        <span style={{ color: "#a0a0a0", fontSize: "16px" }}>March 2, 2024</span>
                                    </div>
                                </div>
                                <div className="col-md-4 mb-30">
                                    <div className="tp-award-img text-center">
                                        <span style={{ color: "#a0a0a0", fontSize: "16px" }}>April 6, 2023</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Award Item */}
                <AwardItem />
            </div>
        </div>
    );
};

export default ModernAgencyAward;