export function formatCaseStudy(item: any) {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title.rendered,
    image: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    categories: item._embedded?.["wp:term"]?.[0]?.map(
      (cat: any) => cat.slug
    ),
  };
}
