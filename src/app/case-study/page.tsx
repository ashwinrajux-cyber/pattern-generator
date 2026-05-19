
import CaseStudyArchive from '@/pages/case-study/CaseStudyArchive';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Agntix - Case Study archive",
};

const page = () => {
  return (
    <CaseStudyArchive />
  );
};

export default page;