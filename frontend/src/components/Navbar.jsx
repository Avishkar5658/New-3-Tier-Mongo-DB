
import React, { useState } from 'react'
import { Link } from "react-router-dom";
import "./Navbar.css"
import { Mountain, UserRound, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, logout } = useAuth();
    const [showProfile, setShowProfile] = useState(false);

    const handleLogout = () => {
        setShowProfile(false);
        logout();
    };

    return (
        <header className='navbar-wrapper'>
            <nav className='navbar'>

                <Link to="/" className="navbar-logo">
                    <Mountain className="logo-icon" />
                    <span>TrekVista</span>
                </Link>

                <div className='navbar-links'>
                    <Link to="/treks">Treks</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                    {user && <Link to="/my-bookings">My Bookings</Link>}

                    {user ? (
                        <div className="profile-menu">

                            <button
                                className="profile-icon-btn"
                                onClick={() => setShowProfile(!showProfile)}
                                aria-label="Open profile menu"
                            >
                                <UserRound size={23} />
                            </button>

                            {showProfile && (
                                <div className="profile-dropdown">

                                    <h3>{user.fullName}</h3>

                                    <p>{user.email}</p>
                                    <p>{user.phone}</p>
                                    <hr />

                                    <button
                                        className="dropdown-logout"
                                        onClick={logout}
                                    >
                                        Logout
                                    </button>

                                </div>
                            )}

                            {showProfile && (
                                <div className="profile-dropdown">

                                    <h3>{user.fullName}</h3>

                                    <p>{user.email}</p>
                                    <p>{user.phone}</p>

                                    <hr />

                                    <button
                                        className="dropdown-logout"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={17} />
                                        Logout
                                    </button>

                                </div>
                            )}

                        </div>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link
                                to="/register"
                                className="register-link"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>

            </nav>
        </header>
    )
}

export default Navbar
