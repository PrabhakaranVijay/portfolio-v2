import { SectionLabel } from "../ui/section-label";

export default function Footer() {
  return (
    <section className="footer-section" id="footer">
      <div className="footer-heading">
        <div className="footer-heading-content">
          <SectionLabel index="05" total="05" label="FOOTER" />
        </div>
      </div>

      <div className="footer-panel">
        <div className="footer-top-grid">
          <div className="footer-identity">
            <div>
              <p className="footer-overline">PRABHAKARAN VIJAY</p>
              <h2>
                AI/ML ENGINEER
                <br />
                FULL STACK DEVELOPER
              </h2>
              <p className="footer-description">
                Building intelligent systems &amp; delightful experiences.
              </p>
            </div>

            <div className="footer-ascii" aria-hidden="true">
              <span>+----------------+</span>
              <span>|  01  10  01  1 |</span>
              <span>|  10  01  10  0 |</span>
              <span>+----------------+</span>
            </div>
          </div>

          <div className="footer-status">
            <p className="footer-overline">STATUS</p>
            <p className="footer-status-value">
              <span className="footer-status-dot" aria-hidden="true" />
              OPEN TO OPPORTUNITIES
            </p>
            <div className="footer-status-links">
              <a href="https://www.linkedin.com/in/prabhakaran-vijay" target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/PrabhakaranVijay" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href="#connect">
                Email <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <div className="footer-nav-group">
            <p>01 / EXPLORE</p>
            <a href="#about">About <span aria-hidden="true">↗</span></a>
            <a href="#stack">Skills <span aria-hidden="true">↗</span></a>
            <a href="#footer">Home <span aria-hidden="true">↗</span></a>
          </div>
          <div className="footer-nav-group">
            <p>02 / BUILD</p>
            <a href="#stack">Stack <span aria-hidden="true">↗</span></a>
            <a href="#about">Experience <span aria-hidden="true">↗</span></a>
          </div>
          <div className="footer-nav-group">
            <p>03 / CONNECT</p>
            <a href="#connect">Email <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/prabhakaran-vijay" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="#connect">Contact <span aria-hidden="true">↗</span></a>
          </div>
          <div className="footer-nav-group">
            <p>04 / ELSEWHERE</p>
            <a href="https://github.com/PrabhakaranVijay" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/prabhakaran-vijay" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>

        <div className="footer-signature">
          <p>© 2026 PRABHAKARAN VIJAY</p>
          <p className="footer-built-by">DESIGNED &amp; BUILT BY PRABHAKARAN · NEXT.JS · TYPESCRIPT</p>
          <a href="#top">↑ BACK TO TOP</a>
        </div>
      </div>
    </section>
  );
}