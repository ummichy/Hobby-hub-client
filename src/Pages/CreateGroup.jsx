import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const CreateGroup = () => {
    useEffect(() => {
        document.title = "Create-Group";
      }, []);
    const { user } = useContext(AuthContext);

    const handleAddGroup = (e) => {
        e.preventDefault();
        const form = e.target;
        const fromData = new FormData(form);
        const newData = Object.fromEntries(fromData.entries());
        console.log(newData);

        fetch('http://localhost:3000/create', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(newData),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log('adding data', data);
                Swal.fire({
                    title: 'Success!',
                    text: 'Group has been created successfully!',
                    icon: 'success',
                    confirmButtonText: 'OK',
                });
                form.reset();
            })
            .catch((error) => {
                console.error('Error creating group:', error);
                Swal.fire({
                    title: 'Error!',
                    text: 'Something went wrong!',
                    icon: 'error',
                    confirmButtonText: 'OK',
                });
            });
    };

    return (
        
       
            <div className='pb-16'>
               <h2 className="text-3xl lg:text-4xl font-bold text-center pt-20 mb-3">Build Your Hobby Hub</h2>
               <p className='text-center mb-8 px-4'>Create a new hobby group to connect individuals with shared interests. Define your group’s focus, invite members, and start building a vibrant community.</p>
                 <div className=" flex items-center justify-center">
                    <div className="backdrop-blur-md bg-white/70 border border-purple-200 shadow-xl rounded-3xl p-10 w-full max-w-4xl">
                

                <form onSubmit={handleAddGroup} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Group Name */}
                    <div>
                        <label className="text-gray-700 font-medium">Group Name</label>
                        <input type="text" name="groupName" placeholder="Enter The Name" required className="mt-1 input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" />
                    </div>

                    {/* Hobby Category */}
                    <div>
                        <label className="text-gray-700 font-medium">Hobby Category</label>
                        <select name="category" required className="mt-1 select select-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500">
                            <option value="">Select Category</option>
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

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="text-gray-700 font-medium">Description</label>
                        <textarea name="description" placeholder="Share what your group is about..." required className="mt-1 textarea textarea-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" rows={4}></textarea>
                    </div>

                    {/* Meeting Location */}
                    <div>
                        <label className="text-gray-700 font-medium">Meeting Location</label>
                        <input type="text" name="location" placeholder="Enter location" required className="mt-1 input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" />
                    </div>

                    {/* Max Members */}
                    <div>
                        <label className="text-gray-700 font-medium">Max Members</label>
                        <input type="number" name="maxMembers" placeholder="10" required className="mt-1 input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" />
                    </div>

                    {/* Start Date */}
                    <div>
                        <label className="text-gray-700 font-medium">Start Date</label>
                        <input type="date" name="startDate" required className="mt-1 input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="text-gray-700 font-medium">Image URL</label>
                        <input type="text" name="image" placeholder="https://image-link.com" required className="mt-1 input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-gray-500" />
                    </div>

                    {/* User Name */}
                    <div>
                        <label className="text-gray-700 font-medium">User Name</label>
                        <input type="text" name="userName" value={user?.displayName || ''} readOnly className="mt-1 input input-bordered w-full bg-gray-100" />
                    </div>

                    {/* User Email */}
                    <div>
                        <label className="text-gray-700 font-medium">User Email</label>
                        <input type="email" name="userEmail" value={user?.email || ''} readOnly className="mt-1 input input-bordered w-full bg-gray-100" />
                    </div>

                    {/* Submit Button */}
                    <div className="md:col-span-2">
                        <button type="submit" className="btn w-full text-lg bg-gradient-to-r from-gray-900 to-gray-700 text-white border-none hover:scale-105 transition-transform duration-200">
                            Create Group
                        </button>
                    </div>
                </form>
            </div>
        </div>
            </div>
            
    );
};

export default CreateGroup;
