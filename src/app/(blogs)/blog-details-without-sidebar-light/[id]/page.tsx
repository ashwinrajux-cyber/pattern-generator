import BlogDetailsWithoutSidebar from '@/pages/blogs/blog-details-without-sidebar/BlogDetailsWithoutSidebar';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Agntix - Blog Details Without Sidebar Light",
};

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    return (
        <BlogDetailsWithoutSidebar id={Number(id)} />
    );
};

export default Page;
