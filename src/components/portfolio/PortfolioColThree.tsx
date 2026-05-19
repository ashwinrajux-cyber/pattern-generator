import portfolioData from '@/data/portfolioData';
import Image from 'next/image';
import Link from 'next/link';

const PortfolioColThree = () => {
    // Helper function to check if item matches any of the keywords
    const hasCategory = (item: typeof portfolioData[0], keywords: string[]) => {
        const lowerKeywords = keywords.map(k => k.toLowerCase());
        if (item.category) {
            const cat = item.category.toLowerCase();
            return lowerKeywords.some(k => cat.includes(k));
        }
        if (item.categories) {
            return item.categories.some(c =>
                lowerKeywords.some(k => c.toLowerCase().includes(k))
            );
        }
        return false;
    };

    // Filter items for each tab
    // Tab 1: All Projects (Exclude items that are strictly just for sliders if needed, or show most)
    // Showing a mix of items. Let's include items 1-60 but maybe exclude some duplicate slider ones if desired. 
    // For now, let's show items matching broadly or just the main ones.
    // The previous code showed 33-42 (9 items). Let's show a larger set for "All".
    const allItems = portfolioData.slice(0, 54); // Showing first 54 items as "All"

    // Tab 2: Branding & Social Media
    const brandingItems = portfolioData.filter(item => hasCategory(item, ["branding", "social media"]));

    // Tab 3: Digital Marketing & SEO
    const digitalItems = portfolioData.filter(item => hasCategory(item, ["digital", "marketing", "seo", "agency"]));

    // Tab 4: UIUX
    const uiuxItems = portfolioData.filter(item => hasCategory(item, ["ui", "ux", "interface", "experience"]));

    // Tab 5: Website Development & Design
    const webItems = portfolioData.filter(item => hasCategory(item, ["web", "website", "development"]));

    // Tab 6: Mobile App Development
    const mobileItems = portfolioData.filter(item => hasCategory(item, ["mobile", "app"]));


    // Function to render portfolio items
    const renderPortfolioItems = (items: typeof portfolioData) => {
        if (items.length === 0) {
            return <div className="col-12"><p className="text-center">No items found.</p></div>
        }
        return items.map(item => (
            <div className="col-lg-4 col-md-6" key={item.id}>
                <div className="tp-portfolio-inner-item mb-65">
                    <div className="tp-portfolio-inner-thumb">
                        <Link href={item.link}><Image style={{ width: "100%", height: "auto" }} src={item.image} alt={item.title} /></Link>
                    </div>
                    <div className="tp-portfolio-inner-content">
                        <h4 className="tp-portfolio-inner-title fs-30"><Link className="tp-line-white" href={item.link}>{item.title}</Link></h4>
                        <span>
                            {item.category ? item.category : item.categories?.[0]}
                        </span>
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <div className="tp-portfolio-inner-ptb pb-70">
            <div className="container container-1430">
                <div className="tp-portfolio-tab-content-wrap">
                    <div className="tab-content" id="nav-tabContent">
                        <div className="tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(allItems)}
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-profile" role="tabpanel" aria-labelledby="nav-profile-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(brandingItems)}
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-contact" role="tabpanel" aria-labelledby="nav-contact-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(digitalItems)}
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-four" role="tabpanel" aria-labelledby="nav-four-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(uiuxItems)}
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-five" role="tabpanel" aria-labelledby="nav-five-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(webItems)}
                            </div>
                        </div>
                        <div className="tab-pane fade" id="nav-six" role="tabpanel" aria-labelledby="nav-six-tab" tabIndex={0}>
                            <div className="row">
                                {renderPortfolioItems(mobileItems)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioColThree;