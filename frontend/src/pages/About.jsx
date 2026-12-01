
import React from 'react';
import './About.css';
import heroImage from '../assets/trek-hero.jpg'

const About = () => {
    return (
        <div className="about-page">

            <section className="about-hero">
                <div className="about-hero-content">
                    <span>ABOUT TREKVISTA</span>
                    <h1>Adventure Begins Where Comfort Ends.</h1>
                    <p>
                        Discover beautiful destinations, explore
                        hidden trails and create unforgettable
                        memories with TrekVista.
                    </p>
                </div>
            </section>

            <section className="about-story">
                <div className="about-story-content">
                    <span>WHO WE ARE</span>
                    <h2>More Than Just A Trekking Experience</h2>
                    <p>
                        TrekVista is a trekking and adventure platform
                        created for people who love exploring nature.
                        We bring adventure lovers closer to mountains,
                        beautiful landscapes and unforgettable journeys.
                    </p>
                    <p>
                        Our goal is to make trekking experiences
                        memorable, enjoyable and accessible for everyone.
                    </p>
                </div>

                <div className="about-story-image">
                    <img
                        src={heroImage}
                        alt="Mountain adventure"
                    />
                </div>
            </section>

            <section className="about-mission">
                <h2>Our Mission</h2>
                <p>
                    To inspire people to explore nature, discover
                    new destinations and experience the beauty
                    of adventure through every journey.
                </p>
            </section>

            <section className="about-values">
                <h2>Why Choose TrekVista?</h2>

                <div className="about-values-grid">

                    <div className="value-card">
                        <h3>Beautiful Destinations</h3>
                        <p>
                            Explore amazing trekking destinations
                            and hidden natural places.
                        </p>
                    </div>

                    <div className="value-card">
                        <h3>Memorable Experiences</h3>
                        <p>
                            Create beautiful memories with
                            every adventure.
                        </p>
                    </div>

                    <div className="value-card">
                        <h3>Adventure Together</h3>
                        <p>
                            Connect with fellow adventure lovers
                            and explore together.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default About;
