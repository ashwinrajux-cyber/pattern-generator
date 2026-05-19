import BlogGridLightMain from '@/pages/blogs/blog-grid-light/BlogGridLightMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Agntix - Blog Grid Light",
};

const page = () => {
    return (
        <BlogGridLightMain />
    );
};

export default page;