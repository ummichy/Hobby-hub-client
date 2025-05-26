import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { useLoaderData } from 'react-router';  
import Swal from 'sweetalert2';

const UpdateGroup = () => {
  useEffect(() => {
      document.title = "Update-groupData";
    }, []);
  const { user } = useContext(AuthContext);
  const { _id,groupName,category,description,location,maxMembers, startDate,image,userEmail,userName
} = useLoaderData();

  const handleUpdateGroup = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updatedGroup = Object.fromEntries(formData.entries());

    fetch(`https://assignment-no-ten-server.vercel.app/create/${_id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedGroup),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            position: 'top-center',
            icon: 'success',
            title: 'Group data updated successfully',
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className='pb-16'>
      <h2 className='text-3xl lg:text-4xl font-bold text-center pt-20 mb-3'>Update Group Data</h2>
      <p className='text-center mb-8 px-4'>
         Edit and update your group's information to keep it current and accurate.
      </p>
      <div className='flex items-center justify-center'>
        <div className='backdrop-blur-md bg-white/70 border border-purple-200 shadow-xl rounded-3xl p-10 w-full max-w-4xl'>
          <form onSubmit={handleUpdateGroup} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          
            <div>
              <label className='text-gray-700 font-medium'>Group Name</label>
              <input
                type='text'
                name='groupName'
                defaultValue={groupName}
                required
                className='mt-1 input input-bordered w-full'
              />
            </div>

          
            <div>
              <label className='text-gray-700 font-medium'>Hobby Category</label>
              <select
                name='category'
                defaultValue={category}
                required
                className='mt-1 select select-bordered w-full'
              >
                <option value=''>Select Category</option>
                <option>Drawing</option>
                <option>Music</option>
                <option>Photography</option>
                <option>Gaming</option>
                <option>Fishing</option>
                <option>Running</option>
                <option>Cooking</option>
                <option>Reading</option>
                <option>Writing</option>
                <option>Traveling</option>
              </select>
            </div>

          
            <div className='md:col-span-2'>
              <label className='text-gray-700 font-medium'>Description</label>
              <textarea
                name='description'
                defaultValue={description}
                required
                className='mt-1 textarea textarea-bordered w-full'
                rows={4}
              ></textarea>
            </div>

         
            <div>
              <label className='text-gray-700 font-medium'>Meeting Location</label>
              <input
                type='text'
                name='location'
                defaultValue={location}
                required
                className='mt-1 input input-bordered w-full'
              />
            </div>

          
            <div>
              <label className='text-gray-700 font-medium'>Max Members</label>
              <input
                type='number'
                name='maxMembers'
                defaultValue={maxMembers}
                required
                className='mt-1 input input-bordered w-full'
              />
            </div>

           
            <div>
              <label className='text-gray-700 font-medium'>Start Date</label>
              <input
                type='date'
                name='startDate'
                defaultValue={startDate}
                required
                className='mt-1 input input-bordered w-full'
              />
            </div>

        
            <div>
              <label className='text-gray-700 font-medium'>Image URL</label>
              <input
                type='text'
                name='image'
                defaultValue={image}
                required
                className='mt-1 input input-bordered w-full'
              />
            </div>

         
            <div>
              <label className='text-gray-700 font-medium'>User Name</label>
              <input
                type='text'
                name='userName'
                defaultValue={user?.displayName || userName}
                readOnly
                className='mt-1 input input-bordered w-full bg-gray-100'
              />
            </div>

          
            <div>
              <label className='text-gray-700 font-medium'>User Email</label>
              <input
                type='email'
                name='userEmail'
                defaultValue={user?.email || userEmail}
                readOnly
                className='mt-1 input input-bordered w-full bg-gray-100'
              />
            </div>

          
            <div className='md:col-span-2'>
              <button
                type='submit'
                className='btn w-full text-lg bg-gradient-to-r from-gray-900 to-gray-700 text-white border-none'
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateGroup;
