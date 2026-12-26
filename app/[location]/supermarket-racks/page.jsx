import React from 'react';
import { indianCities } from '@/lib/city';  
import { cityOg } from '@/lib/og';
import { redirect } from 'next/navigation';
import Supermarketrack from './Supermarketrack';

const SITE_URL = "https://www.siscosteelproducts.com"

const formatCity = (location) =>
    location.replaceAll('-', ' ').replace(/\b\w/g, char => char.toUpperCase());

export async function generateStaticParams() {
    return indianCities.map((location) => ({
        location,
    }));
}

export async function generateMetadata({ params }) {
    const { location } = await params;
    const city = formatCity(location);

    return {
        title: `Supermarket Display Racks ${city} | Sisco Steel Products`,
        description: `Sisco Steel Products makes supermarket display racks at its ${city} factory. We plan your layout, make wall, centre and corner racks and fit them.`,
        alternates: { canonical: `${SITE_URL}/${location}/supermarket-racks` },
        openGraph: cityOg('supermarket-racks', location, city),
    };
}

export default async function Page({ params }) {
    const { location } = await params;

     if (!indianCities.includes(location)) {
        redirect('/');
    }


    const city = formatCity(location);

    return (
        <>
            <Supermarketrack city={city}  />
        </>
    );
}