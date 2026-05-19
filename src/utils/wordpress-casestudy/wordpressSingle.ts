

export interface CaseStudy {
    id: number;
    date: string;
    slug: string;
    title: { rendered: string };
    content: { rendered: string };
    excerpt: { rendered: string };
    services: string[];
    challenges: string;
    context: string;
    process: string;
    impact: string;
    industry: string[]; // This might be a string or array based on previous check, but API showed 'industry' field might not be there, check 'aca' or 'categories'
    _embedded?: {
        "wp:featuredmedia"?: Array<{
            source_url: string;
            alt_text: string;
        }>;
        "wp:term"?: Array<Array<{
            id: number;
            name: string;
            slug: string;
        }>>;
    };
}

export async function getSingleCaseStudy(slug: string): Promise<CaseStudy | null> {
    const url = `https://aproitsolutions.com/wp-json/wp/v2/case_study?slug=${slug}&_embed`;
    console.log("Fetching Case Study URL:", url);

    const res = await fetch(
        url,
        { next: { revalidate: 60 } }
    );

    if (!res.ok) {
        throw new Error("failed to fetch case study");
    }

    const data: CaseStudy[] = await res.json();
    console.log("API Response Length for slug '" + slug + "':", data.length);

    return data.length ? data[0] : null;
}