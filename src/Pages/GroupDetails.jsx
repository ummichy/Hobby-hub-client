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
       
            <div className='container mx-auto px-2'>
                <h1 className='text-center text-4xl font-bold md:pt-20 pt-14 mb-3'>Group Overview</h1>
                <p className='text-center mb-10 px-2'>View key information about this hobby group, including its purpose and organizer.

</p>
 <div className="max-w-2xl mx-auto  p-8 bg-white shadow-lg rounded-xl mb-14">
    <img src={group.image} alt={group.groupName} className="w-full h-56 md:h-96 object-cover rounded-md mb-6" />
            <h2 className="text-3xl font-bold  mb-2">{group.groupName}</h2>
            <p className="text-gray-600 mb-4"><strong>Category:</strong> {group.category}</p>
            <p className="text-gray-700 mb-4">{group.description}</p>
            <p><strong>Meeting Location:</strong> {group.location}</p>
            <p><strong>Max Members:</strong> {group.maxMembers}</p>
            <p><strong>Start Date:</strong> {group.startDate}</p>
            <p><strong>Created by:</strong> {group.userName} ({group.userEmail})</p>
           


<button  className="btn w-full text-lg bg-gradient-to-r from-gray-900 to-gray-700 text-white border-none hover:scale-105 transition-transform duration-200 mt-4">
                           Join Group
                        </button>






        </div>
            </div>
            
    );
};

export default GroupDetails;
