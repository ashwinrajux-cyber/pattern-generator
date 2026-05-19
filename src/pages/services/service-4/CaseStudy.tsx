import React from "react";
import image1 from "../../../../public/assets/img/service/case-study/image1.png";
import image2 from "../../../../public/assets/img/service/case-study/image2.png";
import image3 from "../../../../public/assets/img/service/case-study/image3.png";
import image4 from "../../../../public/assets/img/service/case-study/image4.png";
import image5 from "../../../../public/assets/img/service/case-study/5.png";
import {StaticImageData} from 'next/image'
import '../../../../public/assets/scss/layout/pages/_caseStudy.scss'
import { ArrowCaseStudy, ArrowTwentyOne } from "@/svg/ArrowIcons";

interface CaseStudyItem {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
}

const caseStudyItems: CaseStudyItem[] = [
  {
    id: 1,
    title: "Website Development & Design",
    description:
      "Transforming Digital Presence: Success of a Leading Matrimonial Website in India with Performance Marketing",
    image: image1,
  },
  {
    id: 2,
    title: "Website Development & Design",
    description:
      "Transforming Digital Presence: Success of a Leading Matrimonial Website in India with Performance Marketing",
    image: image2,
  },
  {
    id: 3,
    title: "Website Development & Design",
    description:
      "Transforming Digital Presence: Success of a Leading Matrimonial Website in India with Performance Marketing",
    image: image3,
  },
  {
    id: 4,
    title: "Website Development & Design",
    description:
      "Transforming Digital Presence: Success of a Leading Matrimonial Website in India with Performance Marketing",
    image: image4,
  },
  {
    id: 5,
    title: "Website Development & Design",
    description:
      "Transforming Digital Presence: Success of a Leading Matrimonial Website in India with Performance Marketing",
    image: image5,
  },
];

interface CaseStudyGridProps {
  items: CaseStudyItem[];
}

const CaseStudyGrid: React.FC<CaseStudyGridProps> = ({ items }) => {
  return (
    <div className="case-study">
      <div className="case-study-title">
        <p>Featured</p>
      </div>
      <div className="case-study-grid">
      {items.map((item,index) =>{
        const isLasrItem = index === items.length-1;
        const isOddCount = items.length % 2 !== 0
        return(
        <div key={item.id} className={`case-study-card ${
          isLasrItem && isOddCount ? 'full-width' : ''
        }`} >
          <img  src={item.image.src} alt={item.title} />
          <h3>{item.title}</h3>
          <h5>{item.description}</h5>
          <p>View Details <span><ArrowCaseStudy /></span></p>
        </div>
      )})

      }
      </div>
    </div>
  );
};

const CaseStudy = () => {
  return (
    <div className="container container-1320 bg-black pt-40">
        <div className="container-heading">
            <div className="subtitle tp_fade_anim">
                <p>Case Study</p>
            </div>
            <div className="tp_fade_anim">
                <h4 className="text-white">Growing sales through <br />exceptional services</h4>
            </div>
        </div>
      <CaseStudyGrid items={caseStudyItems} />
    </div>
  );
};

export default CaseStudy;
