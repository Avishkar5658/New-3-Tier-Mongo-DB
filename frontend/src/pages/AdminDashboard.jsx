
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import {
    LogOut,
    Mountain,
    PlusCircle,
    Users,
    CalendarDays
} from 'lucide-react';

import './AdminDashboard.css';
RY
function AdminDashboard() {

    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="admin-dashboard">

            <header className="admin-header">

                <h2>
                    <Mountain size={25} />
                    TrekVista Admin
                </h2>

                <button onClick={handleLogout}>
                    <LogOut size={18} />
                    Logout
                </button>

            </header>

            <main className="admin-content">

                <h1>Welcome, {user?.fullName || 'Admin'}!</h1>

                <p>
                    Manage your trekking website from here.
                </p>

                <div className="admin-action-card">

                    <PlusCircle size={35} />

                    <h3>Manage Treks</h3>

                    <p>
                        Add new treks, update trek details
                        and manage existing treks.
                    </p>

                    <button onClick={() => navigate('/manage-treks')}>
                        Manage Treks
                    </button>

                </div>

                <div className="admin-action-card">

                    <Users size={35} />

                    <h3>Manage Users</h3>

                    <p>
                        View all registered users, manage user details
                        and track their bookings.
                    </p>

                    <button onClick={() => navigate('/manage-users')}>
                        Manage Users
                    </button>

                </div>

                <div className="admin-action-card">

                    <CalendarDays size={35} />

                    <h3>Manage Bookings</h3>

                    <p>
                        View all trek bookings, track booking status
                        and manage reservations.
                    </p>

                    <button onClick={() => navigate('/manage-bookings')}>
                        Manage Bookings
                    </button>

                </div>

            </main>

        </div>
    );
}

export default AdminDashboard;
