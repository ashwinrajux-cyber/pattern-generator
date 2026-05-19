"use client"
import React, { useEffect, useState } from 'react';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import BlogGridTwoItem from '@/components/blog/subComponents/BlogGridTwoItem';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader'; // Using Home header for consistency? Or Inner? User asked for blog-grid-light template but dark style.
import CreativeStudioFooter from '@/layouts/footers/CreativeStudioFooter';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';
import { ArrowSvg } from '@/svg';

// Interface for API Data
interface WpPost {
    id: number;
    date: string;
    title: { rendered: string };
    link: string;
    uagb_featured_image_src?: { medium: string[]; full: string[] }; // Common in some WP setups
    uagb_author_info?: { display_name: string; author_link: string };
    // Add other fields as discovered, fallbacks will be used
}

// Adapter interface for BlogGridTwoItem
interface BlogDT {
    id: number;
    img: string; // The component might expect 'img' or 'image', checking usages... BlogGridTwoItem uses 'image'
    image: string;
    date: string;
    author: string;
    authorImg?: string; // WP usually doesn't give this easily without _embed, will use placeholder
    category: string;
    title: string;
    link: string;
    videoUrl?: string;
}

const BlogGridLightMain = () => {
    const [posts, setPosts] = useState<BlogDT[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                console.log("Fetching blogs from aproitsolutions...");
                const res = await fetch('https://aproitsolutions.com/wp-json/wp/v2/blog?_embed&per_page=9');

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const data = await res.json();
                console.log("API Response Data:", data);

                if (Array.isArray(data)) {
                    const mappedPosts: BlogDT[] = data.map((post: any) => {
                        try {
                            // Defensive Image Extraction
                            let imageUrl = "/assets/img/blog/blog-grid-1.jpg";
                            if (post?.uagb_featured_image_src?.full?.[0]) {
                                imageUrl = post.uagb_featured_image_src.full[0];
                            } else if (post?._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
                                imageUrl = post._embedded['wp:featuredmedia'][0].source_url;
                            }

                            // Defensive Date Formatting
                            let dateStr = "Date Unavailable";
                            if (post?.date) {
                                const dateObj = new Date(post.date);
                                if (!isNaN(dateObj.getTime())) {
                                    dateStr = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                                }
                            }

                            // Defensive Author Extraction
                            const authorName = post?._embedded?.author?.[0]?.name
                                || post?.uagb_author_info?.display_name
                                || "wpuser";

                            const authorAvatar = post?._embedded?.author?.[0]?.avatar_urls?.['96'];

                            return {
                                id: post?.id || Math.random(),
                                image: imageUrl,
                                img: imageUrl,
                                date: dateStr,
                                author: authorName,
                                authorImg: authorAvatar,
                                category: "Inspiration",
                                title: post?.title?.rendered || "Untitled Post",
                                link: `/blog-details-without-sidebar-light/${post.id}`,
                            };
                        } catch (err) {
                            console.error("Error mapping individual post:", err, post);
                            return null;
                        }
                    }).filter(item => item !== null) as BlogDT[];

                    setPosts(mappedPosts);
                } else {
                    console.error("Data is not an array:", data);
                    setError("Invalid data format received.");
                }
            } catch (error: any) {
                console.error("Failed to fetch blogs", error);
                setError(error.message || "Failed to load blogs.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <ScrollSmoothProvider>
            <CursorAndBackgroundProvider>
                <AnimationWrapper>
                    <div id="magic-cursor" className="cursor-white-bg">
                        <div id="ball"></div>
                    </div>

                    <BackToTop />
                    <HomeMainHeader />

                    <div id="smooth-wrapper">
                        <div id="smooth-content">
                            <main style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
                                {/* Custom Header Section */}
                                <div className="container container-1330 pt-100 pb-60" style={{ marginTop: '80px' }}>
                                    <div className="row">
                                        <div className="col-12 text-center text-lg-start position-relative">
                                            <span style={{ color: '#888', textTransform: 'uppercase', fontSize: '14px', display: 'block', marginBottom: '10px' }}>• Blog Post ______</span>
                                            <h1 style={{ color: '#fff', fontSize: '80px', lineHeight: '1', fontWeight: 700, margin: 0 }}>
                                                Best blog <span style={{ display: 'inline-block', position: 'relative', transform: 'rotate(45deg)' }}><ArrowSvg width="40" height="40" color="#fff" /></span><br />
                                                of the week...
                                            </h1>
                                        </div>
                                    </div>
                                </div>

                                <div className="tp-blog-gird-sidebar-ptb pb-120">
                                    <div className="container container-1330">
                                        <div className="row">
                                            {loading && <div className="col-12 text-center"><p style={{ color: '#fff' }}>Loading...</p></div>}

                                            {error && <div className="col-12 text-center"><p style={{ color: 'red' }}>Error: {error}</p></div>}

                                            {!loading && !error && posts.length === 0 && (
                                                <div className="col-12 text-center"><p style={{ color: '#fff' }}>No posts found.</p></div>
                                            )}

                                            {!loading && !error && posts.map((blog) => (
                                                <BlogGridTwoItem key={blog.id} blog={blog as any} colClass='col-lg-4 col-md-6' titleFont='fs-24' />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default BlogGridLightMain;
