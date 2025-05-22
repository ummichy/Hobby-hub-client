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
        <div className="max-w-4xl mx-auto mt-10 p-8 bg-white shadow-lg rounded-xl">
            <img src={group.image} alt={group.groupName} className="w-full h-64 object-cover rounded-md mb-6" />
            <h2 className="text-3xl font-bold text-purple-700 mb-2">{group.groupName}</h2>
            <p className="text-gray-600 mb-4"><strong>Category:</strong> {group.category}</p>
            <p className="text-gray-700 mb-4">{group.description}</p>
            <p><strong>Meeting Location:</strong> {group.location}</p>
            <p><strong>Max Members:</strong> {group.maxMembers}</p>
            <p><strong>Start Date:</strong> {group.startDate}</p>
            <p><strong>Created by:</strong> {group.userName} ({group.userEmail})</p>
            <button className="btn mt-6 bg-purple-600 text-white hover:bg-purple-700">Join Group</button>
        </div>
    );
};

export default GroupDetails;
