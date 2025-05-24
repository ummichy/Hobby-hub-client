import React, { useEffect, useState } from 'react';

const FeaturedGroups = () => {
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/featured')
            .then(response => response.json())
            .then(data => setGroups(data))
            .catch(error => console.error('Error fetching featured groups:', error));
    }, []);

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <h2 className="text-3xl font-bold mb-6 text-center">Featured Hobby Groups</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map(group => (
                    <div key={group._id} className="p-6 shadow-lg rounded-xl border bg-white">
                        <img src={group.image} alt={group.groupName} className="rounded-xl h-48 w-full object-cover mb-4" />
                        <h3 className="text-xl font-semibold">{group.groupName}</h3>
                        <p className="text-sm text-gray-500 mb-2">{group.hobbyCategory}</p>
                        <p className="text-sm">{group.description?.slice(0, 80)}...</p>
                        <p className="text-sm mt-2 font-medium text-blue-600">Start Date: {group.startDate}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedGroups;
