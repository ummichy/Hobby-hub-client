import React, { useEffect, useState } from 'react';

const FeaturedGroups = () => {
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        fetch('https://assignment-no-ten-server.vercel.app/featured')
            .then(response => response.json())
            .then(data => {
                const groupArray = Array.isArray(data) ? data : data.featuredGroups;
                setGroups(groupArray || []);
            })
            .catch(error => console.error('Error fetching featured groups:', error));
    }, []);

    return (
        <div className="container mx-auto py-10 px-4 md:px-10">
            <div className='px-2 lg:px-24'>
                <h2 className="md:text-4xl text-3xl font-bold mb-4 text-center text-gray-800">
                    Discover Active Hobby Communities in Progress
                </h2>
                <p className='text-center mb-8 px-4 text-gray-600'>
                    Join dynamic and thriving hobby groups that are currently underway, where passionate members connect, collaborate, and create together. These ongoing communities offer exciting events, interactive discussions, and meaningful experiences designed to keep enthusiasts engaged and inspired every day.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.isArray(groups) && groups.map(group => (
                    <div
                        key={group._id}
                        className="p-6 shadow-lg rounded-xl bg-white transition duration-300 transform hover:scale-105 hover:shadow-xl"
                    >
                        <img
                            src={group.image}
                            alt={group.groupName}
                            className="rounded-xl h-48 w-full object-cover mb-4"
                        />
                        <h3 className="text-xl font-semibold text-gray-800">{group.groupName}</h3>
                        <p className="text-sm text-gray-500 mb-2 ">{group.hobbyCategory}</p>
                        <p className="text-sm text-gray-800">{group.description?.slice(0, 80)}...</p>
                        <p className="text-sm mt-2 font-medium text-gray-700">Start Date: {group.startDate}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedGroups;
