import React from 'react';
import { indianCities } from '@/lib/city';  
import { cityOg } from '@/lib/og';
import { redirect } from 'next/navigation';
import MezzanineFloors from './MezzanineFloors';

export async function generateStaticParams() {
    return indianCities.map((location) => ({
        location,
    }));
}

const SITE_URL = "https://www.siscosteelproducts.com";

// The SEO sheet lists a canonical and OG tags for the Delhi mezzanine page only,
// so neither is set for the other cities.
export async function generateMetadata({ params }) {
    const { location } = await params;
    if (location !== 'delhi') return {};
    return {
        alternates: { canonical: `${SITE_URL}/delhi/mezzanine-floors` },
        openGraph: cityOg('mezzanine-floors', location, 'Delhi'),
    };
}

export default async function Page({ params }) {
    const { location } = await params;

     if (!indianCities.includes(location)) {
        redirect('/');
    }


    const city = location
        .replaceAll('-', ' ')
        .replace(/\b\w/g, char => char.toUpperCase());

    return (
        <>
            <MezzanineFloors city={city} location={location} />
        </>
    );
}