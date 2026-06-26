import { StarIcon, QuoteIcon } from './Icons.jsx'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya Nair',
    role: 'Head of Data Engineering',
    company: 'Flipkart',
    initials: 'PN',
    color: '#6C47FF',
    quote: 'NeuralFlow cut our pipeline build time from 3 weeks to 2 days. The AI-powered anomaly detection alone saved us four production incidents in our first month.',
    stars: 5,
  },
  {
    id: 2,
    name: 'Marcus Webb',
    role: 'CTO',
    company: 'Meridian Analytics',
    initials: 'MW',
    color: '#00E5C3',
    quote: 'We evaluated five platforms. NeuralFlow was the only one where currency switching and multi-region pricing was actually isolated from the rendering layer — no flicker, no reflow. Impressive engineering.',
    stars: 5,
  },
  {
    id: 3,
    name: 'Sophie Laurent',
    role: 'VP of Product',
    company: 'Datastream GmbH',
    initials: 'SL',
    color: '#FF4747',
    quote: 'Our compliance team was nervous about switching vendors. NeuralFlow audit logs and GDPR tooling gave them confidence in under a week. We were live in production in two.',
    stars: 5,
  },
]

const LOGOS = [
  { name: 'Flipkart', abbr: 'FK' },
  { name: 'Meridian', abbr: 'MN' },
  { name: 'Datastream', abbr: 'DS' },
  { name: 'Proxima', abbr: 'PX' },
  { name: 'Orbis', abbr: 'OB' },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        {/* Logos */}
        <div className="testimonials__logos" aria-label="Trusted by these companies">
          <p className="testimonials__logos-label">Trusted by data teams at</p>
          <ul className="testimonials__logo-list" role="list">
            {LOGOS.map((logo) => (
              <li key={logo.name} className="testimonials__logo-item">
                <span className="testimonials__logo-abbr" aria-hidden="true">{logo.abbr}</span>
                <span className="testimonials__logo-name">{logo.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <header className="testimonials__header">
          <p className="section-eyebrow">Reviews</p>
          <h2 id="testimonials-heading" className="section-title">
            What data teams say<br />
            <span className="gradient-text">after switching</span>
          </h2>
        </header>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.id} className="testimonial-card">
              <div className="testimonial-card__top">
                <div className="testimonial-card__quote-icon" aria-hidden="true">
                  <QuoteIcon />
                </div>
                <div className="testimonial-card__stars" aria-label={`${t.stars} out of 5 stars`}>
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
              </div>

              <p className="testimonial-card__text">{t.quote}</p>

              <footer className="testimonial-card__author">
                <div
                  className="testimonial-card__avatar"
                  style={{ '--avatar-color': t.color }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div className="testimonial-card__info">
                  <cite className="testimonial-card__name">{t.name}</cite>
                  <span className="testimonial-card__role">
                    {t.role}, <strong>{t.company}</strong>
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Stats bar */}
        <div className="testimonials__stats" aria-label="Platform statistics">
          {[
            { value: '4,200+', label: 'Teams worldwide' },
            { value: '2.4B+',  label: 'Events processed daily' },
            { value: '99.98%', label: 'Platform uptime' },
            { value: '90%',    label: 'Avg ops reduction' },
          ].map((stat) => (
            <div key={stat.label} className="testimonials__stat">
              <span className="testimonials__stat-value">{stat.value}</span>
              <span className="testimonials__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
