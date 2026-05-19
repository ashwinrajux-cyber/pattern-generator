"use client"
import React from 'react';
import { useRouter } from 'next/router';
import BlogDetailsWithoutSidebar from './BlogDetailsWithoutSidebar';
import Wrapper from '@/layouts/wrapper';
import Head from 'next/head';

const BlogDetailsDynamic = () => {
    const router = useRouter();
    const { id } = router.query;

    return (
        <Wrapper>
            <Head>
                <title>Blog Details - Apro IT Solutions</title>
            </Head>
            <BlogDetailsWithoutSidebar id={id ? Number(id) : undefined} />
        </Wrapper>
    );
};

export default BlogDetailsDynamic;
