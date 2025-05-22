import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyGroups = () => {
    const { user } = useContext(AuthContext);
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/create')
            .then(res => res.json())
            .then(data => {
                const userGroups = data.filter(g => g.userEmail === user.email);
                setGroups(userGroups);
            });
    }, [user.email]);

    const handleDelete = id => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'This group will be permanently deleted!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then(result => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/create/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            Swal.fire('Deleted!', 'Your group has been deleted.', 'success');
                            setGroups(groups.filter(g => g._id !== id));
                        }
                    });
            }
        });
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-purple-700 mb-8">My Groups</h2>
            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Group Name</th>
                            <th>Category</th>
                            <th>Members</th>
                            <th>Start Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {groups.map(group => (
                            <tr key={group._id}>
                                <td>{group.groupName}</td>
                                <td>{group.category}</td>
                                <td>{group.maxMembers}</td>
                                <td>{group.startDate}</td>
                                <td className="flex gap-2">
                                    <Link to={`/update-group/${group._id}`} className="btn btn-sm bg-blue-500 text-white">Update</Link>
                                    <button onClick={() => handleDelete(group._id)} className="btn btn-sm bg-red-500 text-white">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyGroups;
