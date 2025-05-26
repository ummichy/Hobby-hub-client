import React, { useEffect } from 'react';
import { Link, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const MyGroups = () => {
    useEffect(() => {
        document.title = "My-groups";
      }, []);
    const groups = useLoaderData();


    const handleDelete = (_id) => {
        console.log("handleDelete called with:", _id);

        if (!_id || typeof _id !== 'string') {
            console.error("Invalid ID passed to handleDelete:", _id);
            Swal.fire({
                title: "Error!",
                text: "Invalid group ID.",
                icon: "error",
            });
            return;
        }

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
   fetch(`https://assignment-no-ten-server.vercel.app/create/${_id}`, {
       method: 'DELETE',
   })
       .then((res) => {
           if (!res.ok) {
               throw new Error("Server error");
           }
           return res.json();
       })
       .then((data) => {
           if (data.deletedCount) {
               Swal.fire({
                   title: "Deleted!",
                   text: "Your group has been deleted.",
                   icon: "success",
               }).then(() => {
                   window.location.reload();
               });
           } else {
               Swal.fire({
                   title: "Error!",
                   text: "Group could not be deleted.",
                   icon: "error",
               });
           }
       })
       .catch((err) => {
                        console.error("Delete failed:", err);
                        Swal.fire({
                            title: "Error!",
                            text: "Delete failed. Try again.",
                            icon: "error",
                        });
                    });
            }
        });
    };

    return (
        <div className="p-4 md:p-6 lg:p-10 max-w-7xl mx-auto">
            <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
   <thead className="bg-gradient-to-r from-blue-100 to-blue-200">
       <tr>
           <th className="px-4 py-3 text-left text-sm md:text-base font-semibold text-gray-700">
               Group Name
           </th>
           <th className="px-4 py-3 text-left text-sm md:text-base font-semibold text-gray-700">
               Category
           </th>
           <th className="px-4 py-3 text-left text-sm md:text-base font-semibold text-gray-700 hidden md:table-cell">
               Description
           </th>
           <th className="px-4 py-3 text-center text-sm md:text-base font-semibold text-gray-700">
               Actions
           </th>
       </tr>
   </thead>
   <tbody className="bg-white divide-y divide-gray-100">
       {groups.length > 0 ? (
                            groups.map((group, index) => (
    <tr
        key={group._id}
        className={
            index % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-100'
        }
    >
        <td className="px-4 py-3 text-gray-800 flex items-center gap-3">
            <img
                src={group.image}
                alt={group.groupName}
                className="w-10 h-10 rounded-full object-cover border border-gray-300"
            />
            <span>{group.groupName}</span>
        </td>
        <td className="px-4 py-3 text-gray-800">{group.category}</td>
        <td className="px-4 py-3 text-gray-800 hidden md:table-cell">
            {group.description}
        </td>
        <td className="px-4 py-3 text-center">
            <div className="flex flex-col md:flex-row gap-2 justify-center">
                <Link to={`/update-group/${group._id}`}>
                    <button className="bg-gray-800 hover:bg-gray-500 text-white px-4 py-1 rounded-sm text-sm transition">
                                         Update</button>
                                 </Link>
                                 <button
                                     onClick={() => handleDelete(group._id)} 
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-sm text-sm transition"
              >Delete</button>
                     </div>
                 </td>
             </tr>
         ))
     ) : (
         <tr>
             <td colSpan="4" className="text-center py-6 text-gray-500">
                 No groups found.
             </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyGroups;
