"use client"
import React, { useEffect, useState } from 'react';
import blogBanner from '../../../../public/assets/img/blog/blog-details/blog-details-banner.jpg';
import CursorAndBackgroundProvider from '@/components/provider/CustomCursorProvider';
import { TwitterTwo } from '@/svg/social-icons/Twitter';
import ScrollSmoothProvider from '@/components/provider/ScrollSmoothProvider';
import AnimationWrapper from '@/components/shared/Animation/AnimationWrapper';
import { DribbleTwo, InstagramSvg } from '@/svg';
import CreativeStudioFooter from '@/layouts/footers/CreativeStudioFooter';
import PostboxDetailsThumb from '@/components/blog/PostboxDetailsThumb';
import PostboxDetailsForm from '@/components/forms/PostboxDetailsForm';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import PostboxComment from '@/components/blog/PostboxComment';
import { FacebookTwo } from '@/svg/social-icons/Facebook';
import Image from 'next/image';
import Link from 'next/link';
import HomeMainFooter from '@/layouts/footers/HomeMainFooter';

import BlogGridTwoItem from '@/components/blog/subComponents/BlogGridTwoItem';

interface Props {
    id?: number;
}

const BlogDetailsWithoutSidebar = ({ id }: Props) => {
    const [post, setPost] = useState<any>(null);
    const [relatedPosts, setRelatedPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        const fetchPost = async () => {
            try {
                const res = await fetch(`https://aproitsolutions.com/wp-json/wp/v2/blog/${id}?_embed`, { cache: 'no-store' });
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setPost(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        const fetchRelatedPosts = async () => {
            try {
                // Fetching 3 posts. In a real scenario, we might want to fetch by category or tag.
                // Here we fetch simple recent posts. We fetch 4 to ensure we have enough if we filter out current.
                const res = await fetch(`https://aproitsolutions.com/wp-json/wp/v2/blog?_embed&per_page=4`);
                if (!res.ok) throw new Error("Failed to fetch related");
                const data = await res.json();

                const mapped = data.filter((p: any) => p.id !== id).slice(0, 3).map((post: any) => {
                    // Mapping logic similar to BlogGridLightMain
                    let imageUrl = "/assets/img/blog/blog-grid-1.jpg";
                    if (post?.uagb_featured_image_src?.full?.[0]) {
                        imageUrl = post.uagb_featured_image_src.full[0];
                    } else if (post?._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
                        imageUrl = post._embedded['wp:featuredmedia'][0].source_url;
                    }

                    const authorName = post?._embedded?.author?.[0]?.name || "Admin";

                    return {
                        id: post.id,
                        image: imageUrl,
                        img: imageUrl, // Component might use either
                        date: new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                        author: authorName,
                        category: "Blog", // Default or extract from terms
                        title: post.title.rendered,
                        link: `/blogs/blog-details-without-sidebar/${post.id}`
                    };
                });
                setRelatedPosts(mapped);
            } catch (error) {
                console.error("Failed to fetch related posts", error);
            }
        };

        fetchPost();
        fetchRelatedPosts();
    }, [id]);

    if (loading) return <div className="text-center pt-100"><p style={{ color: 'white' }}>Loading...</p></div>;
    if (!post) return <div className="text-center pt-100"><p style={{ color: 'white' }}>Post not found</p></div>;

    const imageUrl = post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || post?.uagb_featured_image_src?.full?.[0] || blogBanner;
    const authorName = post?._embedded?.author?.[0]?.name || "Admin";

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
                            <main>
                                <section id="postbox" className="postbox-area tp-blog-details-ptb pt-110 pb-80">
                                    <div className="container container-1750">
                                        <div className='tp-blog-details-banner fix mb-100' style={{ marginTop: '100px' }}>
                                            <div className="tp-blog-details-title-box mb-30 text-center">
                                                <div className="tp-blog-details-meta mb-20">
                                                    <span style={{ color: '#ccc', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '14px' }}>
                                                        {post._embedded?.['wp:term']?.[0]?.[0]?.name || "Inspiration"}
                                                    </span>
                                                    <span style={{ color: '#ccc', margin: '0 10px' }}>•</span>
                                                    <span style={{ color: '#ccc', fontSize: '14px' }}>4 min read</span>
                                                </div>
                                                <h1 className="postbox-title fs-34" style={{ color: 'white', fontSize: '4rem', fontWeight: 'bold', marginBottom: '30px' }} dangerouslySetInnerHTML={{ __html: post.title.rendered }} />

                                                <div className="row justify-content-center mt-30" style={{ gap: '40px' }}>
                                                    <div className="col-auto text-start">
                                                        <span style={{ display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', marginBottom: '5px' }}>Author</span>
                                                        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px' }}>{authorName}</span>
                                                    </div>
                                                    <div className="col-auto text-start">
                                                        <span style={{ display: 'block', fontSize: '12px', color: '#888', textTransform: 'uppercase', marginBottom: '5px' }}>Published on:</span>
                                                        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px' }}>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                                    </div>

                                                </div>
                                            </div>
                                            <Image width={1920} height={1000} style={{ width: "100%", height: "auto", marginTop: "153px" }} data-speed=".8" src={imageUrl} alt={post.title.rendered} />
                                        </div>
                                    </div>
                                    <div className="container container-1230">
                                        <div className='row'>
                                            <div className="col-12">
                                                <div className="postbox-wrapper mb-115">
                                                    <div className="postbox-details-text mb-45">
                                                        {/* <div className="tp-blog-masonry-item-top d-flex justify-content-center align-items-center mb-30" style={{ gap: '20px' }}>
                                                            <div className="tp-blog-masonry-item-user d-flex align-items-center">
                                                                <div className="tp-blog-masonry-item-user-content">
                                                                    <span style={{ color: 'white' }}>By {authorName}</span>
                                                                </div>
                                                            </div>
                                                            <div className="tp-blog-masonry-item-time">
                                                                <span style={{ color: 'white' }}>{new Date(post.date).toLocaleDateString()}</span>
                                                            </div>
                                                        </div> */}
                                                        {/* Restored to dark theme style: White text, no background */}
                                                        <div className="white-text-content">
                                                            <style dangerouslySetInnerHTML={{
                                                                __html: `
                                                                .white-text-content, .white-text-content * { color: white !important; }
                                                            `}} />
                                                            <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />

                                                            {post.custom_group_data && post.custom_group_data.map((item: any, index: number) => (
                                                                <div key={index} className="mt-4">
                                                                    {item.heading && <h3 className="mb-3" style={{ color: 'white' }}>{item.heading}</h3>}
                                                                    {item.description && <div dangerouslySetInnerHTML={{ __html: item.description }} />}
                                                                    {item.image && (
                                                                        <div className="mt-3 mb-3">
                                                                            <img src={item.image} alt={item.heading || "Blog Image"} style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }} />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {post._embedded?.['wp:term'] && (
                                                        <div className="postbox-details-tag-wrap d-flex justify-content-between align-items-center">
                                                            <div className="postbox-details-tag d-flex align-items-center mb-0">
                                                                <span>Tags :</span>
                                                                <div className="tagcloud">
                                                                    {post._embedded['wp:term'].flat().map((term: any) => (
                                                                        <Link key={term.id} href="#">{term.name}</Link>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="postbox-details-social">
                                                                <Link href="#">
                                                                    <span><FacebookTwo /></span>
                                                                </Link>{" "}
                                                                <Link href="#">
                                                                    <span><TwitterTwo /></span>
                                                                </Link>{" "}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>


                                    {relatedPosts.length > 0 && (
                                        <div className="related-blogs-area pt-50 ">
                                            <div className="container container-1230">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <h3 className="postbox-title mb-40" style={{ color: 'white' }}>Related Blogs</h3>
                                                    </div>
                                                    {relatedPosts.map(blog => (
                                                        <BlogGridTwoItem key={blog.id} blog={blog} colClass="col-lg-4 col-md-6" />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                </section>
                            </main>
                            <HomeMainFooter bgColor="#101010" />
                        </div>
                    </div>
                </AnimationWrapper>
            </CursorAndBackgroundProvider>
        </ScrollSmoothProvider>
    );
};

export default BlogDetailsWithoutSidebar;