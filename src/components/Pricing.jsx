import { useRef, useEffect, useCallback } from 'react'
import { CheckIcon, XIcon, ArrowRightIcon } from './Icons.jsx'
import './Pricing.css'

// ============================================================
// MULTI-DIMENSIONAL PRICING MATRIX
// base_rate (USD/month) × billing_multiplier × regional_tariff
// ============================================================
const PRICING_MATRIX = {
  tiers: {
    starter: {
      name: 'Starter',
      base_rate: 49,      // USD/month base
      description: 'For small teams getting started with data automation',
      cta: 'Start free trial',
      highlight: false,
    },
    pro: {
      name: 'Pro',
      base_rate: 149,
      description: 'For growing teams with serious data infrastructure needs',
      cta: 'Start free trial',
      highlight: true,
    },
    enterprise: {
      name: 'Enterprise',
      base_rate: 499,
      description: 'For large orgs requiring custom SLAs and dedicated support',
      cta: 'Contact sales',
      highlight: false,
    },
  },
  billing_multipliers: {
    monthly: 1.0,
    annual:  0.8,   // 20% discount
  },
  regional_tariffs: {
    USD: { symbol: '$', multiplier: 1.0,   locale: 'en-US' },
    INR: { symbol: '₹', multiplier: 83.5,  locale: 'en-IN' },
    EUR: { symbol: '€', multiplier: 0.93,  locale: 'de-DE' },
  },
}

const FEATURES_MATRIX = {
  starter: [
    { label: '5 active pipelines',        included: true },
    { label: '500K events / month',        included: true },
    { label: '3 team members',             included: true },
    { label: 'Email support',              included: true },
    { label: 'Audit logs',                 included: false },
    { label: 'Custom connectors',          included: false },
    { label: 'Dedicated infra',            included: false },
  ],
  pro: [
    { label: 'Unlimited pipelines',        included: true },
    { label: '50M events / month',         included: true },
    { label: '20 team members',            included: true },
    { label: 'Priority support (24h SLA)', included: true },
    { label: 'Audit logs',                 included: true },
    { label: 'Custom connectors',          included: true },
    { label: 'Dedicated infra',            included: false },
  ],
  enterprise: [
    { label: 'Unlimited pipelines',        included: true },
    { label: 'Unlimited events',           included: true },
    { label: 'Unlimited team members',     included: true },
    { label: '4h SLA (dedicated CSM)',     included: true },
    { label: 'Audit logs + SIEM export',   included: true },
    { label: 'Custom connectors',          included: true },
    { label: 'Dedicated infra + VPC',      included: true },
  ],
}

// Compute price — pure function, called only to update text nodes
function computePrice(tierKey, billing, currency) {
  const tier     = PRICING_MATRIX.tiers[tierKey]
  const bMult    = PRICING_MATRIX.billing_multipliers[billing]
  const region   = PRICING_MATRIX.regional_tariffs[currency]
  const rawPrice = tier.base_rate * bMult * region.multiplier
  const rounded  = Math.round(rawPrice)
  return { price: rounded, symbol: region.symbol }
}

// ============================================================
// CRITICAL: Update ONLY the price text nodes — no re-render
// ============================================================
function updatePriceNodes(billing, currency) {
  const nodes = document.querySelectorAll('[data-price-node]')
  nodes.forEach((node) => {
    const tierKey = node.getAttribute('data-price-node')
    const { price, symbol } = computePrice(tierKey, billing, currency)
    // Direct DOM text mutation — zero component re-render
    node.textContent = `${symbol}${price.toLocaleString()}`
  })
  // Also update the billing-label nodes
  const labels = document.querySelectorAll('[data-billing-label]')
  labels.forEach((label) => {
    label.textContent = billing === 'annual' ? '/mo, billed annually' : '/month'
  })
}

export default function Pricing() {
  const billingRef = useRef('monthly')
  const currencyRef = useRef('USD')

  // Initial render — set values once
  useEffect(() => {
    updatePriceNodes(billingRef.current, currencyRef.current)
  }, [])

  // Toggle billing — isolated DOM update only
  const handleBillingToggle = useCallback((value) => {
    if (billingRef.current === value) return
    billingRef.current = value
    updatePriceNodes(billingRef.current, currencyRef.current)

    // Update toggle UI (direct DOM, not state)
    document.querySelectorAll('[data-billing-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-billing-btn') === value ? 'true' : 'false')
      btn.classList.toggle('pricing__toggle-btn--active', btn.getAttribute('data-billing-btn') === value)
    })

    // Show/hide savings badge (direct DOM)
    const badge = document.querySelector('[data-savings-badge]')
    if (badge) {
      badge.style.opacity = value === 'annual' ? '1' : '0'
    }
  }, [])

  // Currency change — isolated DOM update only
  const handleCurrencyChange = useCallback((e) => {
    currencyRef.current = e.target.value
    updatePriceNodes(billingRef.current, currencyRef.current)
  }, [])

  return (
    <section id="pricing" className="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <header className="pricing__header">
          <p className="section-eyebrow">Pricing</p>
          <h2 id="pricing-heading" className="section-title">
            Simple pricing,<br />
            <span className="gradient-text">no surprises</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
            Start free, scale as you grow. All plans include a 14-day free trial.
          </p>
        </header>

        {/* Controls — billing toggle + currency selector */}
        <div className="pricing__controls">
          {/* Billing Toggle */}
          <div className="pricing__toggle" role="group" aria-label="Billing cycle">
            <button
              className="pricing__toggle-btn pricing__toggle-btn--active"
              data-billing-btn="monthly"
              aria-pressed="true"
              onClick={() => handleBillingToggle('monthly')}
            >
              Monthly
            </button>
            <button
              className="pricing__toggle-btn"
              data-billing-btn="annual"
              aria-pressed="false"
              onClick={() => handleBillingToggle('annual')}
            >
              Annual
            </button>
          </div>

          <span
            className="pricing__savings-badge"
            data-savings-badge
            aria-live="polite"
            style={{ opacity: 0 }}
          >
            Save 20%
          </span>

          {/* Currency Selector */}
          <label className="pricing__currency-label" htmlFor="currency-select">
            Currency:
            <select
              id="currency-select"
              className="pricing__currency-select"
              aria-label="Select currency"
              defaultValue="USD"
              onChange={handleCurrencyChange}
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </label>
        </div>

        {/* Pricing Cards */}
        <div className="pricing__grid">
          {Object.entries(PRICING_MATRIX.tiers).map(([tierKey, tier]) => (
            <article
              key={tierKey}
              className={`pricing-card${tier.highlight ? ' pricing-card--highlight' : ''}`}
            >
              {tier.highlight && (
                <div className="pricing-card__popular" aria-label="Most popular plan">
                  Most popular
                </div>
              )}

              <div className="pricing-card__header">
                <h3 className="pricing-card__name">{tier.name}</h3>
                <p className="pricing-card__desc">{tier.description}</p>
              </div>

              <div className="pricing-card__price-block">
                <div className="pricing-card__price">
                  {/* data-price-node — updated directly via DOM, no re-render */}
                  <span
                    className="pricing-card__amount"
                    data-price-node={tierKey}
                    aria-live="polite"
                  >
                    $49
                  </span>
                </div>
                <span className="pricing-card__period" data-billing-label>/month</span>
              </div>

              <a
                href={tierKey === 'enterprise' ? '#contact' : '#signup'}
                className={`pricing-card__cta${tier.highlight ? ' pricing-card__cta--primary' : ''}`}
              >
                {tier.cta}
                <ArrowRightIcon />
              </a>

              <ul className="pricing-card__features" role="list">
                {FEATURES_MATRIX[tierKey].map((feat, i) => (
                  <li key={i} className={`pricing-card__feature${!feat.included ? ' pricing-card__feature--excluded' : ''}`}>
                    {feat.included ? <CheckIcon /> : <XIcon />}
                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
