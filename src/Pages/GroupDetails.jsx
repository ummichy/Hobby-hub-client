import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const GroupDetails = () => {
    const { id } = useParams();
    const [group, setGroup] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/create`)
            .then(res => res.json())
            .then(data => {
                const found = data.find(g => g._id === id || g._id?.$oid === id); // for ObjectId support
                setGroup(found);
            });
    }, [id]);

    if (!group) return <p className="text-center mt-10 text-lg">Loading group details...</p>;

    return (
        <div className="max-w-4xl mx-auto mt-14 p-8 bg-white shadow-lg rounded-xl mb-14">
            <img src={group.image} alt={group.groupName} className="w-full h-96 object-cover rounded-md mb-6" />
            <h2 className="text-3xl font-bold  mb-2">{group.groupName}</h2>
            <p className="text-gray-600 mb-4"><strong>Category:</strong> {group.category}</p>
            <p className="text-gray-700 mb-4">{group.description}</p>
            <p><strong>Meeting Location:</strong> {group.location}</p>
            <p><strong>Max Members:</strong> {group.maxMembers}</p>
            <p><strong>Start Date:</strong> {group.startDate}</p>
            <p><strong>Created by:</strong> {group.userName} ({group.userEmail})</p>
           

<a href="#_" class="relative inline-block text-lg group mt-4">
    <span class="relative z-10 block px-5 py-2 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
        <span class="absolute inset-0 w-full h-full px-5 py-2 rounded-lg bg-gray-50"></span>
        <span class="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
        <span class="relative">Join Group</span>
    </span>
    <span class="absolute bottom-0 right-0 w-full h-10 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
</a>



        </div>
    );
};

export default GroupDetails;
