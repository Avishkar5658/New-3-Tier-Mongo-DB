
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert('Thank you for contacting TrekVista!');

        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
    };

    return (
        <div className="contact-page">

            <section className="contact-hero">
                <h1>Get In Touch</h1>
                <p>
                    Have a question or planning your next adventure?
                    We would love to hear from you.
                </p>
            </section>

            <section className="contact-content">

                <div className="contact-info">
                    <span>CONTACT US</span>
                    <h2>Let's Talk About Your Next Adventure</h2>

                    <p>
                        Have questions about our treks or need
                        assistance? Send us a message.
                    </p>

                    <div className="contact-detail">
                        <h3>Email</h3>
                        <p>support@trekvista.com</p>
                    </div>

                    <div className="contact-detail">
                        <h3>Phone</h3>
                        <p>+91 XXXXX XXXXX</p>
                    </div>

                    <div className="contact-detail">
                        <h3>Location</h3>
                        <p>Pune, Maharashtra, India</p>
                    </div>
                </div>

                <div className="contact-form-card">

                    <h2>Send Us A Message</h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Send Message
                        </button>

                    </form>

                </div>

            </section>

        </div>
    );
};

export default Contact;
