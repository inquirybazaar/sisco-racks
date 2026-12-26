import React from 'react';
import SlottedAngleRacks from './SlottedAngleRacks';
import { indianCities } from '@/lib/city';  
import { cityOg } from '@/lib/og';
import { redirect } from 'next/navigation';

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
        title: `Slotted Angle Racks in ${city} | Sisco Steel Products`,
        description: `Looking for slotted angle racks in ${city}? Sisco Steel Products makes heavy-duty MS racks for warehouses, shops and stores. Get a free quote.`,
        alternates: { canonical: `${SITE_URL}/${location}/slotted-angle-racks` },
        openGraph: cityOg('slotted-angle-racks', location, city),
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
            <SlottedAngleRacks city={city} location={location} />
        </>
    );
}