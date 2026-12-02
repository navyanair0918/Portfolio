import { useState } from "react";
import "./styles.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}Navya-Nair-Resume.pdf`;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Navya Nair home"><span className="brand-mark">N</span><span>NAVYA NAIR<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} type="button" aria-expanded={menuOpen} aria-controls="nav-links" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            <span></span><span></span>
          </button>
          <div className={menuOpen ? "nav-links is-open" : "nav-links"} id="nav-links" onClick={() => setMenuOpen(false)}>
            <a href="#work">Projects</a>
            <a href="#research">Research</a>
            <a href="#about">About</a>
            <a href="#contact" className="nav-contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"></span> COMPUTER ENGINEERING · MUMBAI, INDIA</p>
            <h1>Building thoughtful<br />technology for a<br /><span className="serif-accent">complex world.</span></h1>
            <p className="hero-intro">I am Navya, a computer engineering student and software developer. I enjoy building useful products and exploring where technology can help.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">See my projects <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={resumeUrl} download>Download resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-proof">
              <div><strong>04</strong><small>SELECTED PROJECTS</small></div>
              <div><strong>WEB + AI</strong><small>AREAS I WORK IN</small></div>
              <div><strong>2027</strong><small>GRADUATING</small></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract satellite view of ocean contours">
            <div className="visual-grid"></div>
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="visual-crosshair crosshair-one"></div>
            <div className="visual-crosshair crosshair-two"></div>
            <div className="visual-coordinate coordinate-top">19°04′ N &nbsp; 72°54′ E</div>
            <div className="visual-coordinate coordinate-bottom">FIELD NOTE / 001</div>
            <div className="visual-center">
              <span className="visual-index">STUDENT · SOFTWARE DEVELOPER</span>
              <span className="visual-name">Ideas into<br /><em>impact.</em></span>
              <span className="visual-rule"></span>
              <span className="visual-caption">Technology shaped by curiosity,<br />care, and evidence.</span>
            </div>
            <div className="visual-marker"><span></span> MUMBAI, IN</div>
          </div>
          <a className="scroll-cue" href="#work"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="shell">
            <div className="section-heading">
              <div><p className="eyebrow"><span className="section-number">01 /</span> SELECTED WORK</p><h2>Projects with <span className="serif-accent">purpose.</span></h2></div>
              <p className="section-aside">Building across machine learning, healthcare, and reliable software systems.</p>
            </div>
            <div className="project-grid">
              <article className="project-card project-feature">
                <div className="project-top"><span className="project-number">01 / ML · ENVIRONMENT</span><a href="https://github.com/navyanair0918/TARS-Main" target="_blank" rel="noopener noreferrer" aria-label="View Spilltrack project on GitHub">↗</a></div>
                <div className="project-visual spilltrack-visual" aria-hidden="true"><div className="project-wave"></div><span>AIS <i>→</i> SAR</span><b>SPILLTRACK</b><small>OIL SPILL DETECTION</small></div>
                <h3>Spilltrack</h3><p>AI-powered marine oil spill detection combining AIS anomaly detection with SAR image classification. Led the pipeline and image preprocessing; the project reached 94.52% validation accuracy and reduced detection latency from 45 minutes to under five seconds.</p>
                <div className="project-tags"><span>Python</span><span>TensorFlow</span><span>EfficientNet-B4</span><span>OpenCV</span></div>
                <a className="project-link" href="https://github.com/navyanair0918/TARS-Main" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
              </article>
              <article className="project-card">
                <div className="project-top"><span className="project-number">02 / HEALTHCARE · FULL STACK</span><a href="https://github.com/navyanair0918/Medical-Vault1" target="_blank" rel="noopener noreferrer" aria-label="View Medical Vault project on GitHub">↗</a></div>
                <div className="project-visual vault-visual" aria-hidden="true"><div className="vault-lock">+</div><span>CONSENT-LED CARE</span><b>MEDICAL VAULT</b><small>SECURE RECORD SHARING</small></div>
                <h3>Medical Vault</h3><p>A full-stack healthcare platform for secure QR-based patient record sharing with consent-controlled doctor access. Added food recognition and portion estimation for personalized nutrition tracking.</p>
                <div className="project-tags"><span>React</span><span>Vite</span><span>Node.js</span><span>Express.js</span><span>MongoDB</span><span>Python</span><span>FastAPI</span><span>Scikit-learn</span><span>JWT</span><span>Docker</span></div>
                <a className="project-link" href="https://github.com/navyanair0918/Medical-Vault1" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
              </article>
              <article className="project-card">
                <div className="project-top"><span className="project-number">03 / FINTECH · JAVA</span><a href="https://github.com/navyanair0918/Virtual-Banking-System" target="_blank" rel="noopener noreferrer" aria-label="View Virtual Banking System project on GitHub">↗</a></div>
                <div className="project-visual banking-visual" aria-hidden="true"><div className="bank-lines"></div><span>SECURE TRANSACTIONS</span><b>VIRTUAL BANKING</b><small>ACCOUNT · TRANSFER · HISTORY</small></div>
                <h3>Virtual Banking System</h3><p>A banking application for authentication, account management, fund transfers, and transaction history, built with input validation and exception handling.</p>
                <div className="project-tags"><span>Java</span><span>MySQL</span><span>JDBC</span></div>
                <a className="project-link" href="https://github.com/navyanair0918/Virtual-Banking-System" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
              </article>
                <article className="project-card">
                <div className="project-top"><span className="project-number">04 / HEALTHCARE · FULL STACK</span></div>
                <div className="project-visual curelink-visual" aria-hidden="true"><div className="curelink-orbit"></div><span>CARE, CONNECTED</span><b>CURELINK</b><small>HEALTHCARE APPLICATION</small></div>
                <h3>CureLink</h3>
                <p>A full-stack healthcare application with authentication, appointment booking, patient record management, and a responsive interface. Developed during my time at Sapphire Infocom.</p>
                <div className="project-tags"><span>React</span><span>Express.js</span><span>Node.js</span><span>MongoDB</span></div>
                <div className="project-links"><a className="project-link" href="https://curelink-theta.vercel.app/" target="_blank" rel="noopener noreferrer">Live application <span aria-hidden="true">↗</span></a><a className="project-link" href="https://github.com/navyanair0918/Curelink" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></div>
              </article>
            </div>
          </div>
        </section>

        <section className="research-section section-pad" id="research">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="section-number">02 /</span> SELECTED RESEARCH</p>
                <h2>Research &amp; <span className="serif-accent">Publications</span></h2>
              </div>
              <p className="section-aside">Turning signals from vessels and satellites into a more focused response to marine oil spill risk.</p>
            </div>

            <article className="publication-card">
              <div className="publication-topline">
                <span className="publication-label"><span className="label-dot"></span> CO-AUTHORED STUDY <i>|</i> SPRINGER NATURE</span>
                <span className="article-type">ORIGINAL RESEARCH ARTICLE</span>
              </div>
              <div className="publication-main">
                <div className="publication-copy">
                  <p className="journal-line">APPLIED GEOMATICS <span>·</span> 20 NOVEMBER 2026</p>
                  <h3>TARS: A Framework for Marine Oil Spill Triage Using AIS Anomaly Detection and SAR Browse Imagery</h3>
                  <p className="publication-context">An event-driven approach that uses unusual vessel behaviour to flag locations for investigation, then assesses satellite imagery around those locations for potential oil slicks.</p>
                  <div className="author-block">
                    <span className="meta-label">AUTHORS</span>
                    <ol className="authors" aria-label="Authors in official publication order">
                      <li>Janice Miranda</li>
                      <li className="highlight-author"><span className="author-you">YOU</span> Navya Nair</li>
                      <li>Gargi Shringare</li>
                      <li>Nazeefa Hussain</li>
                      <li>Kirti Bhadange</li>
                      <li>Amiya Kumar Tripathy</li>
                    </ol>
                  </div>
                  <div className="publication-links">
                    <a className="button button-light" href="https://link.springer.com/article/10.1007/s12518-026-00837-5" target="_blank" rel="noopener noreferrer">Read Published Paper <span aria-hidden="true">↗</span></a>
                    <a className="doi-link" href="https://doi.org/10.1007/s12518-026-00837-5" target="_blank" rel="noopener noreferrer"><span className="meta-label">DOI</span> 10.1007/s12518-026-00837-5 <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
                <div className="publication-aside">
                  <div className="cover-art" aria-hidden="true">
                    <div className="cover-grid"></div><div className="cover-contour contour-a"></div><div className="cover-contour contour-b"></div><div className="cover-contour contour-c"></div>
                    <span className="cover-kicker">APPLIED GEOMATICS · 2026</span>
                    <span className="cover-title">TARS<span>FIELD STUDY / 18.4</span></span>
                    <span className="cover-coordinates">SAR / AIS<br />19° N · 72° E</span>
                    <span className="cover-orbit"></span>
                  </div>
                  <div className="publication-facts">
                    <div><span className="meta-label">JOURNAL</span><strong>Applied Geomatics</strong><small>Springer Nature</small></div>
                    <div><span className="meta-label">ISSUE</span><strong>Vol. 18, Issue 4</strong><small>2026</small></div>
                    <div><span className="meta-label">CONTRIBUTION</span><strong>Second author</strong><small>Navya Nair</small></div>
                  </div>
                </div>
              </div>
            </article>

            <div className="research-overview">
              <div className="overview-heading">
                <p className="eyebrow"><span className="section-number">THE STUDY /</span> RESEARCH OVERVIEW</p>
                <h3>From vessel behaviour<br />to satellite evidence.</h3>
              </div>
              <div className="overview-copy">
                <p>TARS (Timely Anomaly Response System) combines Automatic Identification System (AIS) vessel telemetry with Sentinel-1 Synthetic Aperture Radar (SAR) browse imagery. The framework uses unusual vessel behaviour to identify locations that may need investigation, then assesses nearby imagery for potential oil slicks.</p>
                <p>Traditional satellite-monitoring workflows can rely on Sentinel-1 Level-1 Ground Range Detected (GRD) scenes of approximately 0.7–1 GB. TARS explores much smaller browse or quicklook imagery—approximately 3,400 times smaller than a GRD product—to make the processing workflow more efficient.</p>
              </div>
            </div>

            <div className="methodology">
              <div className="methodology-head">
                <div><p className="eyebrow"><span className="section-number">THE PIPELINE /</span> AIS → SAR</p><h3>A five-stage triage workflow</h3></div>
                <span className="methodology-note">PAPER METHODOLOGY</span>
              </div>
              <div className="method-flow">
                <article className="method-step">
                  <span className="step-index">01</span><span className="step-icon" aria-hidden="true">⌁</span>
                  <h4>AIS data processing</h4>
                  <p>Process vessel telemetry and movement. Apply a speed-change filter to surface unusual movement.</p>
                  <span className="step-tag">VESSEL SIGNALS</span>
                </article>
                <article className="method-step">
                  <span className="step-index">02</span><span className="step-icon" aria-hidden="true">◎</span>
                  <h4>Vessel anomaly detection</h4>
                  <p>Use HDBSCAN for groupings and rendezvous patterns; validate distance, speed, and coastline proximity. Apply Isolation Forest with an explicit alarm budget.</p>
                  <span className="step-tag">SPATIAL VALIDATION</span>
                </article>
                <article className="method-step">
                  <span className="step-index">03</span><span className="step-icon" aria-hidden="true">⌖</span>
                  <h4>Satellite selection</h4>
                  <p>Use AIS locations to select corresponding Sentinel-1 browse imagery and create a 25 km vessel-centred crop.</p>
                  <span className="step-tag">SENTINEL-1 BROWSE</span>
                </article>
                <article className="method-step">
                  <span className="step-index">04</span><span className="step-icon" aria-hidden="true">▧</span>
                  <h4>Image classification</h4>
                  <p>Evaluate potential slicks; compare whole scenes and vessel-centred crops with full-resolution chips and intensity-statistics boosting.</p>
                  <span className="step-tag">IMAGE EVALUATION</span>
                </article>
                <article className="method-step">
                  <span className="step-index">05</span><span className="step-icon" aria-hidden="true">↗</span>
                  <h4>Research evaluation</h4>
                  <p>Assess anomaly detection, AUC, held-out-year performance, and scores when slicks are up to 5 km from a vessel.</p>
                  <span className="step-tag">PERFORMANCE TESTS</span>
                </article>
              </div>
              <p className="methodology-footnote">The workflow summarizes the paper’s overall methodology; it does not imply that every stage was individually developed by every author.</p>
            </div>

            <div className="findings">
              <div className="findings-heading">
                <div><p className="eyebrow"><span className="section-number">THE PAPER /</span> EVALUATION</p><h3>Results reported in the paper.</h3></div>
                <p>Evaluation results reported in the TARS paper. AUC measures ranking/discrimination performance; it is <strong>not accuracy</strong>.</p>
              </div>
              <div className="metrics-grid">
                <div className="metric-card metric-feature"><span className="metric-kicker">VESSEL COVERAGE</span><strong>12,068</strong><p>real vessels evaluated</p><span className="metric-mark" aria-hidden="true">↗</span></div>
                <div className="metric-card"><span className="metric-kicker">SPATIAL CHECKS</span><strong>38% <i>→</i> 0.09%</strong><p>possible-rendezvous flags after spatial checks</p></div>
                <div className="metric-card"><span className="metric-kicker">ESCALATION / US TRAFFIC DAY</span><strong>2.2–2.6%</strong><p>of vessels escalated per cycle</p></div>
                <div className="metric-card metric-auc"><span className="metric-kicker">WHOLE BROWSE SCENE</span><strong>0.55</strong><p>AUC · scene classification</p></div>
                <div className="metric-card metric-auc metric-best"><span className="metric-kicker">VESSEL-CENTRED 25 KM CROP</span><strong>0.909</strong><p>AUC · browse-crop classifier</p><span className="best-badge">HIGHEST AUC IN PAPER</span></div>
                <div className="metric-card metric-auc"><span className="metric-kicker">FULL-RESOLUTION CHIP</span><strong>0.638</strong><p>AUC · chip model</p></div>
                <div className="metric-card metric-auc"><span className="metric-kicker">INTENSITY STATISTICS</span><strong>0.840</strong><p>AUC · gradient boosting</p></div>
                <div className="metric-card metric-auc"><span className="metric-kicker">HELD-OUT YEAR</span><strong>0.882</strong><p>AUC · Gulf-trained model</p></div>
                <div className="metric-card metric-time"><span className="metric-kicker">TARS PROCESSING</span><strong>~3 sec</strong><p>processing time</p></div>
              </div>
              <div className="latency-note"><span className="latency-icon" aria-hidden="true">◷</span><p><strong>Processing time is not end-to-end response time.</strong> TARS processing takes approximately three seconds, while satellite revisit and publication time (approximately two days) affect end-to-end latency.</p></div>
            </div>

            <div className="contribution">
              <div className="contribution-number">02</div>
              <div className="contribution-copy"><p className="eyebrow">MY CONTRIBUTION</p><h3>Curiosity, rigour,<br /><span className="serif-accent">collaboration.</span></h3></div>
              <div className="contribution-details">
                <p>As a second author, I supported the work through:</p>
                <ul>
                  <li>Literature survey and background research</li>
                  <li>Comparative analysis of methods</li>
                  <li>Experimental discussions</li>
                  <li>Interpretation of research results</li>
                  <li>Validation support</li>
                </ul>
                <p className="contribution-note">A collaborative contribution to the published study—not a claim of sole design or development of the TARS system.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="shell about-layout">
            <div className="about-intro"><p className="eyebrow"><span className="section-number">03 /</span> A LITTLE ABOUT ME</p><h2>Engineering with<br /><span className="serif-accent">a human lens.</span></h2><p>Final-year Computer Engineering student at Don Bosco Institute of Technology. I enjoy turning complex problems into useful, dependable software—and exploring how data and AI can help us understand the world around us.</p></div>
            <div className="about-details">
              <div className="detail-block"><span className="meta-label">EXPERIENCE</span><div className="experience-row"><div><strong>Full Stack Web Developer</strong><span>Sapphire Infocom · CureLink healthcare application</span></div><small>SEP — DEC 2025</small></div><div className="experience-row"><div><strong>Web Developer Intern</strong><span>Tech Innovators · PHP, Laravel, MySQL</span></div><small>JAN — FEB 2026</small></div></div>
              <div className="detail-block"><span className="meta-label">EDUCATION</span><div className="experience-row"><div><strong>B.E. Computer Engineering</strong><span>Don Bosco Institute of Technology</span></div><small>2023 — 2027</small></div></div>
              <div className="detail-block"><span className="meta-label">TOOLKIT</span><div className="skill-list"><span>Java</span><span>Python</span><span>JavaScript</span><span>C</span><span>Machine Learning</span><span>NLP</span><span>MERN Stack</span><span>OOP</span><span>SQL</span><span>HTML</span><span>PHP</span><span>Laravel</span><span>Bootstrap</span><span>Docker</span><span>GitHub</span></div></div>
              <div className="detail-block"><span className="meta-label">CERTIFICATES</span><div className="skill-list"><span>Java Programming</span><span>MERN Full Stack Development</span><span>Machine Learning and NLP</span></div></div>
              <div className="detail-block achievement-row"><span className="achievement-star" aria-hidden="true">✳</span><div><span className="meta-label">RECOGNITION</span><strong>First Prize · Innovex 2025</strong><span>For Spilltrack, an AI-powered marine oil spill detection system · DBIT</span></div></div>
            </div>
          </div>
        </section>





        <section className="contact-section" id="contact">
          <div className="shell contact-content">
            <p className="eyebrow"><span className="section-number">04 /</span> WHAT’S NEXT?</p>
            <h2>Let’s make something<br /><span className="serif-accent">matter.</span></h2>
            <p>Open to opportunities and thoughtful collaborations in software and practical AI.</p>
            <a className="button button-primary" href="mailto:nairnavya1809@gmail.com">Say hello <span aria-hidden="true">↗</span></a>
            <div className="contact-links"><a href="mailto:nairnavya1809@gmail.com">nairnavya1809@gmail.com</a><a href="tel:+919167260019">+91-9167260019</a><a href={resumeUrl} download>Download resume</a><a href="https://www.linkedin.com/in/navyanair0918" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/navyanair0918" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="shell footer-inner"><a className="brand" href="#home"><span className="brand-mark">N</span><span>NAVYA NAIR<span className="brand-dot">.</span></span></a><span>DESIGNED WITH INTENTION · © <span>{new Date().getFullYear()}</span> NAVYA NAIR</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </>
  );
}
