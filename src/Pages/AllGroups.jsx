import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const AllGroups = () => {
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/create')
            .then((res) => res.json())
            .then((data) => setGroups(data));
    }, []);

    return (
        <div>
            <div className='container mx-auto'>
                <div className='pt-24 pb-8 px-20'
                ><h2 className="text-4xl font-bold text-center mb-3">Hobby Groups Directory
</h2>
<p className='text-center'>Discover a wide range of hobby groups created by members of the HobbyHub community. Each group offers unique activities and interests—from arts and crafts to outdoor adventures.</p></div>
 
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {groups.map((group) => (
                    <div key={group._id} className="bg-white rounded-xl shadow-lg p-5 border">
                        <img src={group.image} alt={group.groupName} className="w-full h-48 object-cover rounded-lg mb-3" />
                        <h3 className="text-xl font-semibold text-purple-600">{group.groupName}</h3>
                        <p className="text-sm mb-2"><strong>Category:</strong> {group.category}</p>
                        <p className="text-sm mb-4">{group.description.slice(0, 80)}...</p>
                        <Link to={`/group/${group._id}`}>
                            <button className="btn btn-sm bg-purple-500 text-white w-full">See More</button>
                        </Link>
                    </div>
                ))}
            </div>
            </div>
           
        </div>
    );
};

export default AllGroups;
