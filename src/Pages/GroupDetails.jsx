import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const GroupDetails = () => {
  useEffect(() => {
      document.title = "Group-details";
    }, []);
  const group = useLoaderData();

 
  const currentDate = new Date();
  const groupStartDate = new Date(group.startDate);

  const handleJoinGroup = () => {
    if (groupStartDate < currentDate) {
      Swal.fire({
        icon: 'warning',
        title: 'Group is no longer active',
        text: 'This group has already started. Joining is no longer allowed.',
        confirmButtonText: 'OK',
      });
    } else {
      // Handle the join group logic here
      Swal.fire({
        icon: 'success',
        title: 'Joined Successfully!',
        text: 'You have joined the group.',
        confirmButtonText: 'OK',
      });
    }
  };

  return (
    <div className='container mx-auto px-2'>
      <h1 className='text-center text-4xl font-bold md:pt-20 pt-14 mb-3'>Group Overview</h1>
      <p className='text-center mb-10 px-2'>
        View key information about this hobby group, including its purpose and organizer.
      </p>

      <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-xl mb-14">
        <img
          src={group.image}
          alt={group.groupName}
          className="w-full h-56 md:h-96 object-cover rounded-md mb-6"
        />
        <h2 className="text-3xl font-bold mb-2">{group.groupName}</h2>
        <p className="text-gray-600 mb-4"><strong>Category:</strong> {group.category}</p>
        <p className="text-gray-700 mb-4">{group.description}</p>
        <p><strong>Meeting Location:</strong> {group.location}</p>
        <p><strong>Max Members:</strong> {group.maxMembers}</p>
        <p><strong>Start Date:</strong> {group.startDate}</p>
        <p><strong>Created by:</strong> {group.userName} ({group.userEmail})</p>

        <button
          onClick={handleJoinGroup}
          className="btn w-full text-lg bg-gradient-to-r from-gray-900 to-gray-700 text-white border-none hover:scale-105 transition-transform duration-200 mt-4"
        >
          Join Group
        </button>
      </div>
    </div>
  );
};

export default GroupDetails;
