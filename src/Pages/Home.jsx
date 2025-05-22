import React from 'react';
import Slider from '../Components/Slider';
import { useLoaderData } from 'react-router';

const Home = () => {
    const create = useLoaderData();
    console.log(create);
    return (
        <div>
            <Slider></Slider>
        </div>
    );
};

export default Home;