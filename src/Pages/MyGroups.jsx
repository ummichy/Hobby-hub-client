import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyGroups = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:3000/create')
      .then(res => res.json())
      .then(data => {
        const userGroups = data.filter(g => g.userEmail === user.email);
        setGroups(userGroups);
      })
      .catch(() => Swal.fire('Error', 'Failed to load groups', 'error'))
      .finally(() => setLoading(false));
  }, [user.email]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This group will be permanently deleted!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`http://localhost:3000/create/${id}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (data.deletedCount > 0) {
          Swal.fire('Deleted!', 'Your group has been deleted.', 'success');
          setGroups(groups.filter(g => g._id !== id));
        }
      } catch {
        Swal.fire('Error', 'Failed to delete group', 'error');
      }
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto bg-white rounded-lg shadow-lg">
      <h2 className="text-4xl font-extrabold text-center text-purple-700 mb-10">My Groups</h2>

      {loading ? (
        <div className="flex justify-center py-20">
          <svg className="animate-spin h-10 w-10 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            ></path>
          </svg>
        </div>
      ) : groups.length === 0 ? (
        <p className="text-center text-gray-500 italic py-20 text-lg">No groups found. Create some groups!</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-purple-100">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-purple-700 font-semibold uppercase tracking-wider">
                  Group Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-purple-700 font-semibold uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-center text-purple-700 font-semibold uppercase tracking-wider">
                  Members
                </th>
                <th scope="col" className="px-6 py-3 text-center text-purple-700 font-semibold uppercase tracking-wider">
                  Start Date
                </th>
                <th scope="col" className="px-6 py-3 text-center text-purple-700 font-semibold uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {groups.map(group => (
                <tr key={group._id} className="hover:bg-purple-50 transition-colors duration-300">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{group.groupName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{group.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-700">{group.maxMembers}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-700">{group.startDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center flex justify-center gap-3">
                    <Link
                      to={`/update-group/${group._id}`}
                      className="inline-block px-4 py-1 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                      aria-label={`Update group ${group.groupName}`}
                    >
                      Update
                    </Link>
                    <button
                      onClick={() => handleDelete(group._id)}
                      className="inline-block px-4 py-1 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                      aria-label={`Delete group ${group.groupName}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyGroups;
