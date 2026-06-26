import { useState, useEffect, useRef, useCallback } from 'react'
import { BrainIcon, PipelineIcon, ShieldIcon, ScaleIcon, APIIcon, AnalyticsIcon, IntegrationIcon } from './Icons.jsx'
import './Features.css'

const FEATURES = [
  {
    id: 0,
    icon: <BrainIcon />,
    title: 'AI-Powered Orchestration',
    tag: 'Core',
    description: 'Our neural inference engine continuously learns from your data patterns, auto-tuning pipeline configurations and predicting failures before they cascade.',
    detail: 'Reduce mean time to detection by 85% with proactive anomaly signals and one-click remediation flows.',
    wide: true,
  },
  {
    id: 1,
    icon: <PipelineIcon />,
    title: 'Visual Pipeline Builder',
    tag: 'Builder',
    description: 'Drag-and-drop nodes across a live canvas. Connect 200+ native data sources without writing a single ETL script.',
    detail: 'Version-controlled pipeline snapshots with instant rollback and A/B deployment support.',
    tall: false,
  },
  {
    id: 2,
    icon: <ShieldIcon />,
    title: 'Zero-Trust Security',
    tag: 'Security',
    description: 'End-to-end encryption, SOC 2 Type II certified, and granular RBAC policies at every pipeline node.',
    detail: 'Audit logs, data lineage tracking, and automated compliance reports for GDPR, HIPAA, and CCPA.',
    tall: true,
  },
  {
    id: 3,
    icon: <ScaleIcon />,
    title: 'Infinite Horizontal Scale',
    tag: 'Infra',
    description: 'Auto-scaling compute that expands from 100 rows to 100 billion — billed only for what you process.',
    detail: 'Burst to 10× capacity in under 30 seconds with our serverless execution layer.',
    tall: false,
  },
  {
    id: 4,
    icon: <AnalyticsIcon />,
    title: 'Real-Time Analytics',
    tag: 'Insights',
    description: 'Sub-second dashboards with customisable KPIs, pipeline health scores, and cost attribution per workflow.',
    detail: 'Export to your BI tool of choice or consume via our live WebSocket streaming API.',
    tall: false,
  },
  {
    id: 5,
    icon: <APIIcon />,
    title: 'Developer-First API',
    tag: 'API',
    description: 'REST, GraphQL, and gRPC endpoints with auto-generated SDKs in Python, TypeScript, Go, and Rust.',
    detail: 'OpenAPI spec always in sync. Interactive playground built in.',
    tall: false,
  },
  {
    id: 6,
    icon: <IntegrationIcon />,
    title: '200+ Native Connectors',
    tag: 'Integrations',
    description: 'One-click connections to every major data warehouse, CRM, payment processor, and cloud storage provider.',
    detail: 'Custom connector SDK available for proprietary systems. Average build time: 4 hours.',
    wide: true,
  },
]

const MOBILE_BREAKPOINT = 768

export default function Features() {
  // activeIndex is the shared state — synced between bento hover and accordion
  const [activeIndex, setActiveIndex] = useState(0)
  const isMobileRef = useRef(typeof window !== 'undefined' && window.innerWidth <= MOBILE_BREAKPOINT)
  const [isMobile, setIsMobile] = useState(isMobileRef.current)

  // Detect breakpoint transitions — transfer active context
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`)
    const handler = (e) => {
      setIsMobile(e.matches)
      // activeIndex already carries the correct index across the transition
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const handleBentoEnter = useCallback((id) => {
    setActiveIndex(id)
  }, [])

  const handleAccordionToggle = useCallback((id) => {
    setActiveIndex(prev => prev === id ? -1 : id)
  }, [])

  return (
    <section id="features" className="features" aria-labelledby="features-heading">
      <div className="container">
        <header className="features__header">
          <p className="section-eyebrow">Platform</p>
          <h2 id="features-heading" className="section-title">
            Everything your data<br />team needs to move faster
          </h2>
          <p className="section-subtitle features__subtitle">
            From ingestion to insight — NeuralFlow handles the infrastructure
            so you focus on what the data means, not how it moves.
          </p>
        </header>

        {/* DESKTOP: Bento Grid */}
        {!isMobile && (
          <div className="bento-grid" role="list" aria-label="Feature highlights">
            {FEATURES.map((f) => (
              <article
                key={f.id}
                className={[
                  'bento-card',
                  f.wide ? 'bento-card--wide' : '',
                  f.tall ? 'bento-card--tall' : '',
                  activeIndex === f.id ? 'bento-card--active' : '',
                ].filter(Boolean).join(' ')}
                onMouseEnter={() => handleBentoEnter(f.id)}
                onFocus={() => handleBentoEnter(f.id)}
                tabIndex={0}
                role="listitem"
                aria-label={f.title}
              >
                <div className="bento-card__glow" aria-hidden="true" />
                <div className="bento-card__icon">{f.icon}</div>
                <span className="bento-card__tag">{f.tag}</span>
                <h3 className="bento-card__title">{f.title}</h3>
                <p className="bento-card__desc">{f.description}</p>
                <p className="bento-card__detail">{f.detail}</p>
              </article>
            ))}
          </div>
        )}

        {/* MOBILE: Accordion */}
        {isMobile && (
          <div className="accordion" role="list" aria-label="Feature highlights">
            {FEATURES.map((f) => {
              const isOpen = activeIndex === f.id
              return (
                <div
                  key={f.id}
                  className={`accordion-item${isOpen ? ' accordion-item--open' : ''}`}
                  role="listitem"
                >
                  <button
                    className="accordion-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`accordion-panel-${f.id}`}
                    id={`accordion-trigger-${f.id}`}
                    onClick={() => handleAccordionToggle(f.id)}
                  >
                    <span className="accordion-item__icon">{f.icon}</span>
                    <span className="accordion-item__title">{f.title}</span>
                    <span className="accordion-item__tag">{f.tag}</span>
                    <span className="accordion-item__chevron" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M5 7L9 11L13 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </button>
                  <div
                    className="accordion-item__panel"
                    id={`accordion-panel-${f.id}`}
                    role="region"
                    aria-labelledby={`accordion-trigger-${f.id}`}
                  >
                    <div className="accordion-item__content">
                      <p className="accordion-item__desc">{f.description}</p>
                      <p className="accordion-item__detail">{f.detail}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
