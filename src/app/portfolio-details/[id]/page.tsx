
import React from 'react';
import { notFound } from 'next/navigation';
import portfolioData from '@/data/portfolioData';
import PortfolioDetailsClient from '@/components/portfolio/PortfolioDetailsClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Agntix - Portfolio Details",
};

interface Props {
    params: Promise<{
        id: string;
    }>;
}

const PortfolioDetailsDynamic = async ({ params }: Props) => {
    const { id } = await params;
    const portfolioItem = portfolioData.find((item) => item.id.toString() === id);

    if (!portfolioItem) {
        return notFound();
    }

    // Find prev/next items
    const currentIndex = portfolioData.findIndex((item) => item.id.toString() === id);
    const prevItem = currentIndex > 0 ? portfolioData[currentIndex - 1] : null;
    const nextItem = currentIndex < portfolioData.length - 1 ? portfolioData[currentIndex + 1] : null;

    return (
        <PortfolioDetailsClient
            portfolioItem={portfolioItem}
            prevItem={prevItem}
            nextItem={nextItem}
        />
    );
};

export default PortfolioDetailsDynamic;
