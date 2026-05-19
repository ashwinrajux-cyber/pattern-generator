"use client";

import { getCaseStudies } from "@/utils/wordpress-casestudy/wordpress";
import { ArrowCaseStudycard } from "@/svg/ArrowIcons";
import { useEffect, useState } from "react";
import './_casestudygrid.scss'
import Link from "next/link";

interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  image: string;
  categories: string[];
}

interface CaseStudyGridProps {
  activeTab: string;
}

const CaseStudyGrid = ({ activeTab }: CaseStudyGridProps) => {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);

  useEffect(() => {
    async function fetchData() {
      const caseStudiesData = await getCaseStudies();
      setCaseStudies(caseStudiesData);
    }

    fetchData();
  }, []);

  const filteredCaseStudies = activeTab === "all"
    ? caseStudies
    : caseStudies.filter(cs => cs.categories?.includes(activeTab));

  return (
    <div className="container">
      <div className="case-study-grid">
        {filteredCaseStudies.map((item) => (
          <div key={item.id} className="case-study-card">
            {item.image && (
              <img src={item.image} alt={item.title} />
            )}
            <Link href={`/case-study/${item.slug}`}>
              <h3>{item.title}</h3>
              <p>Read More <ArrowCaseStudycard /></p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudyGrid;
