
import React from 'react'
import {
  Mountain,
  ShieldCheck,
  Trees,
  Users,
} from 'lucide-react'
import './WhyChooseUs.css'

const features = [
  {
    icon: Mountain,
    title: 'Expert Trek Guides',
    description:
      'Explore trails with knowledgeable guides who help make every adventure memorable.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety First',
    description:
      'Plan your adventure with safety-conscious preparation and clear trek information.',
  },
  {
    icon: Trees,
    title: 'Nature Experiences',
    description:
      'Discover scenic mountain trails, lush forests and the beauty of the Sahyadris.',
  },
  {
    icon: Users,
    title: 'Group Adventures',
    description:
      'Meet fellow adventure lovers and create unforgettable memories together.',
  },
]

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-heading">
          <p className="why-eyebrow">THE TREKVISTA DIFFERENCE</p>
          <h2>
            More Than Just a <span>Trek</span>
          </h2>
          <p>
            Every journey is an opportunity to explore nature,
            challenge yourself and create memories.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <article className="why-card" key={feature.title}>
                <div className="why-icon">
                  <Icon size={29} strokeWidth={1.8} />
                </div>

                <span className="why-number">
                  0{index + 1}
                </span>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
