
import { notFound } from "next/navigation";
import { getSingleCaseStudy } from "@/utils/wordpress-casestudy/wordpressSingle";
import CaseStudyDetails from "@/components/case-study/CaseStudyDetails";
import { Metadata } from 'next';

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const caseStudy = await getSingleCaseStudy(slug);

    if (!caseStudy) {
        return {
            title: 'Case Study Not Found',
        };
    }

    return {
        title: `Case Study: ${slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - Apro IT Solutions`,
        description: caseStudy.excerpt.rendered.replace(/<[^>]*>?/gm, '').slice(0, 160),
    };
}

export default async function CaseStudySingle({ params }: PageProps) {
    const { slug } = await params;
    console.log("--------------------------------------------------")
    console.log("CaseStudySingle Page Loaded");
    console.log("Slug from params:", slug);

    const caseStudy = await getSingleCaseStudy(slug);
    console.log("Case Study Data found:", caseStudy ? "Yes" : "No");
    if (caseStudy) {
        console.log("Case Study Title:", caseStudy.title?.rendered);
    } else {
        console.log("Case Study is NULL for slug:", slug);
    }
    console.log("--------------------------------------------------")

    if (!caseStudy) {
        notFound();
    }

    return <CaseStudyDetails caseStudy={caseStudy} />;
}
