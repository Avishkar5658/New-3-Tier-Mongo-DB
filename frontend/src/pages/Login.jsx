
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });

            const data = await response.json();
            console.log('LOGIN RESPONSE:', data);
            console.log('ROLE:', data.user?.role);
            if (!response.ok) {
                alert(data.message || 'Invalid Email or Password!');
                return;
            }

            const userData = {
                fullName: data.user.name,
                email: data.user.email,
                phone: data.user.phone,
                role: data.user.role
            };

            login(userData, data.token);
            console.log('Backend role:', data.user.role);
            console.log('Saved user data:', userData);

            if (data.user.role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/');
            }

        } catch (error) {
            console.error('Login Error:', error);
            alert('Unable to connect to server!');
        }
    };
    return (
        <div className="login-container">

            <div className="login-card">

                <h1>Welcome Back!</h1>

                <p>Login to continue your TrekVista journey.</p>

                <form onSubmit={handleSubmit}>

                    <div className="login-field">
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit">
                        Login
                    </button>

                </form>

                <p className="register-text">
                    Don't have an account? <a href="/register">Register</a>
                </p>

            </div>

        </div>
    );
};

export default Login;
