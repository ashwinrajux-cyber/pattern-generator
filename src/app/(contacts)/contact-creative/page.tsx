
import ContactCreativeMain from '@/pages/contacts/contact-creative/ContactCreativeMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Agntix - Contact Creative",
};

const page = () => {
    return (
        <ContactCreativeMain />
    );
};

export default page;
