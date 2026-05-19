
import React, { Suspense } from 'react';
import { Metadata } from 'next';
import ServiceTabMain from '@/components/service-tab/ServiceTabMain';

export const metadata: Metadata = {
    title: "Agntix - Service Details with Tabs",
};

const ServiceTabPage = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ServiceTabMain />
        </Suspense>
    );
};

export default ServiceTabPage;
