import { ArrowRightIcon } from './Icons.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      {/* Background mesh */}
      <div className="hero__mesh" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__badge animate-fade-up">
          <span className="hero__badge-dot" aria-hidden="true" />
          Now in General Availability — v3.0
        </div>

        <h1 className="hero__title animate-fade-up animate-delay-1">
          Automate Everything.<br />
          <span className="gradient-text">Scale Infinitely.</span>
        </h1>

        <p className="hero__subtitle animate-fade-up animate-delay-2">
          NeuralFlow connects, transforms, and orchestrates your data pipelines
          using advanced AI — so your team ships features, not scripts.
          Cut manual operations by <strong>90%</strong> from day one.
        </p>

        <div className="hero__cta animate-fade-up animate-delay-3">
          <a href="#pricing" className="hero__btn-primary">
            Start for free
            <ArrowRightIcon />
          </a>
          <a href="#features" className="hero__btn-secondary">
            See how it works
          </a>
        </div>

        <div className="hero__social-proof animate-fade-up animate-delay-4">
          <div className="hero__avatars" aria-hidden="true">
            {['A', 'M', 'R', 'S', 'T'].map((l, i) => (
              <span key={i} className="hero__avatar" style={{ '--i': i }}>{l}</span>
            ))}
          </div>
          <p className="hero__proof-text">
            <strong>4,200+</strong> data teams trust NeuralFlow
          </p>
        </div>

        {/* Dashboard preview */}
        <div className="hero__preview animate-fade-up animate-delay-4" aria-hidden="true">
          <div className="hero__preview-bar">
            <span /><span /><span />
            <span className="hero__preview-url">app.neuralflow.ai / pipelines</span>
          </div>
          <div className="hero__preview-body">
            <div className="hero__pipeline">
              {['Ingest', 'Transform', 'Validate', 'Deploy'].map((step, i) => (
                <div key={step} className="hero__pipeline-step">
                  <div className="hero__pipeline-node" style={{ '--idx': i }}>
                    <div className="hero__pipeline-pulse" />
                    <span className="hero__pipeline-num">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="hero__pipeline-label">{step}</span>
                  {i < 3 && <div className="hero__pipeline-line" />}
                </div>
              ))}
            </div>
            <div className="hero__metrics">
              <div className="hero__metric">
                <span className="hero__metric-value">99.98<small>%</small></span>
                <span className="hero__metric-label">Uptime SLA</span>
              </div>
              <div className="hero__metric">
                <span className="hero__metric-value">12<small>ms</small></span>
                <span className="hero__metric-label">Avg latency</span>
              </div>
              <div className="hero__metric">
                <span className="hero__metric-value">2.4<small>M</small></span>
                <span className="hero__metric-label">Events/sec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
