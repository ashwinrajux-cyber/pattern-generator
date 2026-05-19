
import { formatCaseStudy } from './format/casestudyformat'
import { formatCategory } from './format/categoryformat'

export async function getCaseStudies() {
    const res = await fetch(
        "https://aproitsolutions.com/wp-json/wp/v2/case_study?_embed",
        { next: { revalidate: 60 } }   
    );
    if (!res.ok) {
    throw new Error("Failed to fetch case studies");
  }
    return (await res.json()).map(formatCaseStudy);
}

export async function getCategories() {
  const res = await fetch(
    "https://aproitsolutions.com/wp-json/wp/v2/categories?per_page=100",
    { next: { revalidate: 3600 } }
  );
  return (await res.json()).map(formatCategory);
}