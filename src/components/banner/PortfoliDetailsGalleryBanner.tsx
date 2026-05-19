import detailsThumb from '../../../public/assets/img/portfolio/portfolio-details-2/portfolio-details-thumb-1.jpg';
import Image, { StaticImageData } from 'next/image';

type Props = {
    image?: StaticImageData | string;
}

const PortfoliDetailsGalleryBanner = ({ image }: Props) => {
    return (
        <div className="tp-pd-2-area pb-140">
            <div className="container-fluid p-0">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="tp-pd-2-banner">
                            <Image
                                style={{ width: "100%", height: "auto" }}
                                data-speed=".8"
                                src={image || detailsThumb}
                                alt="details thumb"
                                width={1920}
                                height={1080}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfoliDetailsGalleryBanner;