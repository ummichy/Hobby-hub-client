import React from 'react';
import Slider from '../Components/Slider';
import { useLoaderData } from 'react-router';
import FeaturedGroups from '../Components/FeaturedGroups';
import TopHobbiesStats from '../Components/TopHobbiesStats';
import ValuesAndVision from '../Components/ValuesAndVision';

const Home = () => {
    const create = useLoaderData();
    console.log(create);
    return (
        <div>
            <Slider></Slider>
            <FeaturedGroups></FeaturedGroups>
            <TopHobbiesStats></TopHobbiesStats>
            <ValuesAndVision></ValuesAndVision>
        </div>
    );
};

export default Home;