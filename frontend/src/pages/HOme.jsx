
import React from 'react'
import { Link } from 'react-router-dom'
import trekHero from '../assets/kalsubai.jpg'


import './HOme.css'

const HOme = () => {
  return (
    <>
      
      <section
        className="hero"
        style={{ backgroundImage: `url(${trekHero})` }}
      >
        <div className="hero-overlay">
          <div className="hero-content">

            <p className="hero-tagline">
              EXPLORE • TREK • DISCOVER
            </p>

            <h1>
              Discover the <span>Wild</span>
              <br />
              Side of <span>Adventure</span>
            </h1>

            <p className="hero-description">
              Discover breathtaking trails, beautiful landscapes
              and unforgettable adventures with TrekVista.
            </p>

            <div className="hero-actions">
              <Link to="/treks" className="primary-button">
                Explore Treks
              </Link>

              <Link to="/treks" className="secondary-button">
                Find My Trek
              </Link>
            </div>

          </div>
        </div>
      </section>

      
      
    </>
  )
}

export default HOme
