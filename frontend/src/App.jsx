
import Navbar from './components/Navbar'

import HOme from './pages/HOme'
import Booking from './pages/Booking'
import Treks from './pages/Treks'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import Contact from './pages/Contact'

import AdminDashboard from './pages/AdminDashboard'

import FeaturedTreks from './components/FeaturedTreks'
import WhyChooseUs from './components/WhyChooseUs'
import ManageTreks from './pages/ManageTreks'

import { Routes, Route, useLocation } from 'react-router-dom'

import MyBookings from './pages/MyBookings' 
import ManageUsers from './pages/ManageUsers'
import ManageBookings from './pages/ManageBookings'

import ProtectedRoute from './components/ProtectedRoute'
import AdminProtectedRoute from './components/AdminProtectedRoute'

function App() {
    const location = useLocation()

    const hideNavbar = [
        '/admin-dashboard',
        '/manage-treks',
        '/manage-users',
        '/manage-bookings'
    ].includes(location.pathname)

    return (
        <>
            {!hideNavbar && <Navbar />}

            <Routes>

                {/* Public Routes */}

                <Route
                    path="/"
                    element={
                        <>
                            <HOme />
                            <FeaturedTreks />
                            <WhyChooseUs />
                        </>
                    }
                />

                <Route path="/booking" element={<Booking />} />

                <Route path="/treks" element={<Treks />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />


                {/* User Protected Route */}

                <Route
                    path="/my-bookings"
                    element={
                        <ProtectedRoute>
                            <MyBookings />
                        </ProtectedRoute>
                    }
                />


                {/* Admin Protected Routes */}

                <Route
                    path="/admin-dashboard"
                    element={
                        <AdminProtectedRoute>
                            <AdminDashboard />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/manage-treks"
                    element={
                        <AdminProtectedRoute>
                            <ManageTreks />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/manage-users"
                    element={
                        <AdminProtectedRoute>
                            <ManageUsers />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/manage-bookings"
                    element={
                        <AdminProtectedRoute>
                            <ManageBookings />
                        </AdminProtectedRoute>
                    }
                />

            </Routes>
        </>
    )
}

export default App;