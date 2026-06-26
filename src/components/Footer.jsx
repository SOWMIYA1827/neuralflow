import { LogoIcon, ArrowRightIcon } from './Icons.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <>
      {/* CTA Band */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container cta-section__inner">
          <div className="cta-section__glow" aria-hidden="true" />
          <h2 id="cta-heading" className="cta-section__title">
            Ready to automate<br />
            <span className="gradient-text">your data stack?</span>
          </h2>
          <p className="cta-section__subtitle">
            14-day free trial. No credit card required. 5-minute setup.
          </p>
          <div className="cta-section__actions">
            <a href="#signup" className="cta-section__btn-primary">
              Get started free
              <ArrowRightIcon />
            </a>
            <a href="#" className="cta-section__btn-secondary">
              Book a demo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" role="contentinfo">
        <div className="container footer__inner">
          <div className="footer__brand">
            <a href="/" className="footer__logo" aria-label="NeuralFlow home">
              <LogoIcon size={28} />
              <span className="footer__brand-name">NeuralFlow</span>
            </a>
            <p className="footer__tagline">
              The AI-native data automation platform for modern teams.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <div className="footer__col">
              <h3 className="footer__col-title">Product</h3>
              <ul role="list">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#">Changelog</a></li>
                <li><a href="#">Roadmap</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h3 className="footer__col-title">Developers</h3>
              <ul role="list">
                <li><a href="#">Documentation</a></li>
                <li><a href="#">API Reference</a></li>
                <li><a href="#">SDKs</a></li>
                <li><a href="#">Status</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h3 className="footer__col-title">Company</h3>
              <ul role="list">
                <li><a href="#">About</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h3 className="footer__col-title">Legal</h3>
              <ul role="list">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Security</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom container">
          <p className="footer__copy">
            © {new Date().getFullYear()} NeuralFlow Inc. All rights reserved.
          </p>
          <p className="footer__compliance">
            <span>SOC 2 Type II</span>
            <span>GDPR Compliant</span>
            <span>ISO 27001</span>
          </p>
        </div>
      </footer>
    </>
  )
}
