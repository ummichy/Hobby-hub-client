import React, { useEffect } from 'react';
import { Link, useLoaderData } from 'react-router';

const AllGroups = () => {
    useEffect(() => {
        document.title = "All-groups";
      }, []);
    const groups = useLoaderData();

    return (
        <div>
            <div className='container mx-auto px-8 lg:px-12 pb-20'>
                <div className='lg:pt-24 pt-12 pb-8 lg:px-20'>
                    <h2 className="text-4xl font-bold text-center mb-3">Hobby Groups Directory</h2>
                    <p className='text-center'>Discover a wide range of hobby groups created by members of the HobbyHub community. Each group offers unique activities and interests—from arts and crafts to outdoor adventures.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {groups.map((group) => (
                        <div key={group._id} className="bg-white rounded-xl shadow-lg p-5 border">
                            <img src={group.image} alt={group.groupName} className="w-full h-48 object-cover rounded-lg mb-3" />
                            <h3 className="text-xl font-semibold ">{group.groupName}</h3>
                            <p className="text-sm mb-2"><strong>Category:</strong> {group.category}</p>
                            <p className="text-sm mb-4">{group.description.slice(0, 80)}...</p>

                            <Link to={`/group/${group._id}`} className="relative inline-block text-lg group">
                                <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                                    <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                                    <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                                    <span className="relative">See More</span>
                                </span>
                                <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0"></span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AllGroups;
