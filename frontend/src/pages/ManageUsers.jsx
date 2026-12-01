
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';

import './ManageUsers.css';

function ManageUsers() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const [editingUser, setEditingUser] = useState(null);

    const [editForm, setEditForm] = useState({
        fullName: '',
        email: '',
        phone: ''
    });

    useEffect(() => {

        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('trekvista-token');

                const response = await fetch(
                    'http://localhost:5000/api/users',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    const normalUsers = data.users.filter(
                        user => user.role !== 'admin'
                    );

                    setUsers(normalUsers);
                } else {
                    console.log(data.message);
                }

            } catch (error) {
                console.log('Error fetching users:', error);
            }
        };

        fetchUsers();

    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
    );

    const handleToggleStatus = async (user) => {
    try {
        const token = localStorage.getItem('trekvista-token');

        const newStatus =
            user.status === 'Inactive' ? 'Active' : 'Inactive';

        const response = await fetch(
            `http://localhost:5000/api/users/${user._id}/status`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            setUsers(prevUsers =>
                prevUsers.map(u =>
                    u._id === user._id ? data.user : u
                )
            );

            alert('User status updated successfully!');
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.log('Status update error:', error);
    }
};

    return (
        <div className="manage-users-page">

            <header className="manage-users-header">

                <button onClick={() => navigate('/admin-dashboard')}>
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </button>

                <h2>
                    <Users size={25} />
                    Manage Users
                </h2>

            </header>

            <main className="manage-users-content">

                <h1>Registered Users</h1>

                <p>View and manage all registered TrekVista users.</p>

                <div className="users-count-card">
                    <Users size={30} />

                    <div>
                        <h3>{users.length}</h3>
                        <p>Total Registered Users</p>
                    </div>
                </div>

                <div className="users-search">

                    <input
                        type="text"
                        placeholder="Search by name, email or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        
                    />

                </div>

                <div className="users-table-container">

                    <table className="users-table">

                        <thead>
                            <tr>
                                <th>Sr. No.</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.length > 0 ? (

                                filteredUsers.map((user, index) => (

                                    <tr key={user.email || index}>
                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phone || 'N/A'}</td>
                                        <td>
                                            <span className={user.status === 'Inactive' ? 'status-inactive' : 'status-active'}>
                                                {user.status || 'Active'}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className={user.status === 'Inactive' ? 'activate-user-btn' : 'deactivate-user-btn'}
                                                onClick={() => handleToggleStatus(user)}
                                            >
                                                {user.status === 'Inactive' ? 'Activate' : 'Deactivate'}
                                            </button>
                                        </td>
                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="4">
                                        No registered users found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </main>

        </div>
    );
}

export default ManageUsers;
