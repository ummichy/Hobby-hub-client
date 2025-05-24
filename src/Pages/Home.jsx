import React from 'react';
import Slider from '../Components/Slider';
import { useLoaderData } from 'react-router';
import FeaturedGroups from '../Components/FeaturedGroups';

const Home = () => {
    const create = useLoaderData();
    console.log(create);
    return (
        <div>
            <Slider></Slider>
            <FeaturedGroups></FeaturedGroups>
        </div>
    );
};

export default Home;