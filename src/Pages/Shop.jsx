import React from 'react';
import Hero from '../Components/Hero/Hero';
import Popular from '../Components/Popular/Popular'; // <-- Add this line
import Offers from '../Components/Offers/Offers'; // <-- Add this line
import NewCollections from '../Components/NewCollections/NewCollections'; // <-- Add this line
import NewsLetter from '../Components/NewsLetter/NewsLetter';

const Shop = () => {
    return (
        <div>
            <Hero />
            <Popular />
            <Offers />
            <NewCollections />
            <NewsLetter />
        </div>
    );
};

export default Shop;