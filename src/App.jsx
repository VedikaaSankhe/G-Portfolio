import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'skills', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="App">
      {/* Cursor Follow Effect */}
      <div 
        className="cursor-glow" 
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />

      {/* Header */}
      <header className={scrolled ? 'scrolled' : ''}>
        <nav className="container">
          <div className="logo">
            <span className="logo-accent">G</span>abrial
          </div>
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'experience', 'skills', 'education', 'contact'].map(section => (
              <li key={section}>
                <a 
                  href={`#${section}`}
                  className={activeSection === section ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection(section); }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/>
                  <line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/>
                  <line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
            <div 
              className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg-animation">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="grid-overlay"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <div className="greeting">
              <span className="wave">👋</span> Hello, I'm
            </div>
            <h1 className="name-title">
              Gabrial <span className="gradient-text">Fernandes</span>
            </h1>
            <div className="typing-container">
              <p className="subtitle">
                <span className="typing-text">Planning Coordination Specialist</span>
              </p>
            </div>
            <p className="hero-description">
              Media Operations Expert at <strong>Condé Nast India</strong> specializing in Revenue Planning, 
              Ad Operations & Strategic Coordination across prestigious brands including Vogue, GQ, and CNT.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Connections</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Major Projects</span>
              </div>
            </div>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
                <span>Get In Touch</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('experience')}>
                <span>View Experience</span>
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-wrapper">
              <div className="profile-img">
                <span>GF</span>
              </div>
              <div className="orbit-ring ring-1"></div>
              <div className="orbit-ring ring-2"></div>
              <div className="floating-badge badge-1">📊</div>
              <div className="floating-badge badge-2">💼</div>
              <div className="floating-badge badge-3">🎯</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-number">01</span>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Get to know more about my background and expertise</p>
          </div>
          <div className="about-content">
            <div className="about-main">
              <div className="quote-card">
                <svg className="quote-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
                <p className="quote-text">We all bloom in our own season.</p>
              </div>
              <div className="about-text">
                <p>
                  An experienced <span className="highlight">media professional</span> with a demonstrated 
                  history of working in the Media industry. Currently serving as Planning - Senior Support 
                  at <span className="highlight">Condé Nast India</span>, managing operations for prestigious 
                  brands including Vogue, CNT, GQ, and AD.
                </p>
                <p>
                  With expertise spanning ad operations, on-air management, sales planning, and strategic coordination, 
                  I bring a comprehensive approach to media operations. My experience includes extensive work with 
                  industry-leading software platforms and successful collaboration with teams both locally and internationally.
                </p>
              </div>
              <div className="tech-showcase">
                <h4>Core Technologies</h4>
                <div className="tech-grid">
                  {[
                    { name: 'AIRWAVES', icon: '📡' },
                    { name: 'EMSIS', icon: '💻' },
                    { name: 'Spectra MD', icon: '📊' },
                    { name: 'Fusion', icon: '🔗' },
                    { name: 'Excel', icon: '📈' },
                    { name: 'SAP', icon: '🗄️' }
                  ].map(tech => (
                    <div key={tech.name} className="tech-card">
                      <span className="tech-icon">{tech.icon}</span>
                      <span className="tech-name">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="about-sidebar">
              <div className="info-card">
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <div>
                    <span className="info-label">Location</span>
                    <span className="info-value">Mumbai, India</span>
                  </div>
                </div>
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                  <div>
                    <span className="info-label">Company</span>
                    <span className="info-value">Condé Nast India</span>
                  </div>
                </div>
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <div>
                    <span className="info-label">Experience</span>
                    <span className="info-value">5+ Years</span>
                  </div>
                </div>
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                  <div>
                    <span className="info-label">Education</span>
                    <span className="info-value">MBA, BCom</span>
                  </div>
                </div>
              </div>
              <div className="achievements-card">
                <h4>Key Achievements</h4>
                <ul>
                  <li>Led IPL 2019 & 2020 operations</li>
                  <li>Managed Cricket World Cup 2019</li>
                  <li>62 Station oversight at Radio Mirchi</li>
                  <li>Multi-brand coordination at Condé Nast</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-number">02</span>
            <h2 className="section-title">Professional Journey</h2>
            <p className="section-subtitle">A timeline of my career milestones and growth</p>
          </div>
          <div className="timeline">
            <ExperienceCard
              title="Planning - Senior Support"
              company="Condé Nast India"
              duration="Sep 2023 - Present"
              period="2 yrs 6 mos"
              location="Mumbai, Maharashtra, India"
              current={true}
              icon="🏢"
              responsibilities={[
                "Print Ads Scheduling (Flatplan creation for Vogue and CNT)",
                "Revenue comparison with previous year and forecasts presentation",
                "In-depth analysis of trends, shortfalls, and successes",
                "Weekly, monthly, and yearly performance summaries for Net Revenue Targets",
                "Daily forecast updates across Print, Digital, Events, and Social Media",
                "Lead Editorial collaboration calls for CNT"
              ]}
            />
            
            <ExperienceCard
              title="Senior Executive Media Operations"
              company="IPG Mediabrands"
              duration="Apr 2023 - Sep 2023"
              period="6 mos"
              location="Mumbai, Maharashtra, India"
              icon="📊"
              responsibilities={[
                "Working for Initiative Sydney/Melbourne/Perth (Mumbai COE)",
                "Campaign performance tracking and optimization",
                "Competitive reporting and post-campaign analysis",
                "Billing reconciliation and media flowchart updates",
                "Using Australian systems: Spectra MD, Fusion"
              ]}
            />
            
            <ExperienceCard
              title="Media Operations Executive"
              company="IPG Mediabrands"
              duration="Sep 2021 - Apr 2023"
              period="1 yr 8 mos"
              location="Mumbai, Maharashtra, India"
              icon="💼"
              responsibilities={[
                "Campaign performance tracking for goal achievement",
                "Partner actualisations for campaign delivery",
                "Departmental project participation"
              ]}
            />
            
            <ExperienceCard
              title="Traffic and Presentation"
              company="Disney Star"
              duration="Jan 2019 - May 2021"
              period="2 yrs 5 mos"
              location="Mumbai, Maharashtra, India"
              highlight="Major Events: Cricket World Cup 2019, IPL 2019 & 2020"
              icon="📺"
              responsibilities={[
                "Promos presentation for Star Sports Network (ON AIR)",
                "Live Sports and recorded programs scheduling",
                "Daily NETWORK maintenance across Star Sports",
                "Scheduled BWF, Pro Kabaddi, Premier League, Bundesliga, Formula 1"
              ]}
            />
            
            <ExperienceCard
              title="Ad Operations"
              company="Radio Mirchi (ENIL)"
              duration="Aug 2017 - Jan 2019"
              period="1 yr 6 mos"
              location="Lower Parel"
              icon="📻"
              responsibilities={[
                "Traffic Scheduling for multiple stations",
                "Managing Chennai, Madurai, Lucknow, Jaipur stations",
                "Daily log reconciliation and DFR/DSDR reporting",
                "Monitoring 62 stations Recon status",
                "Working with EMSIS (Electronic Media Solution in SAP)"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-number">03</span>
            <h2 className="section-title">Skills & Expertise</h2>
            <p className="section-subtitle">Technical proficiencies and professional competencies</p>
          </div>
          <div className="skills-layout">
            <SkillCategory
              icon="📊"
              title="Operations & Planning"
              color="#6366f1"
              skills={[
                { name: "Scheduling", level: 95 },
                { name: "Sales Planning", level: 90 },
                { name: "Operations Management", level: 92 },
                { name: "Business Planning", level: 88 },
                { name: "Budgeting & Forecasting", level: 85 }
              ]}
            />
            
            <SkillCategory
              icon="💼"
              title="Business & Strategy"
              color="#8b5cf6"
              skills={[
                { name: "Business Strategy", level: 87 },
                { name: "Market Research", level: 85 },
                { name: "Business Insights", level: 90 },
                { name: "Analytics", level: 92 },
                { name: "Problem Solving", level: 93 }
              ]}
            />
            
            <SkillCategory
              icon="📺"
              title="Media & Broadcasting"
              color="#ec4899"
              skills={[
                { name: "Broadcast Television", level: 90 },
                { name: "Traffic & Presentation", level: 95 },
                { name: "Advertising Operations", level: 93 },
                { name: "Entertainment Industry", level: 88 },
                { name: "Sales Operations", level: 90 }
              ]}
            />
            
            <SkillCategory
              icon="💻"
              title="Technical Skills"
              color="#06b6d4"
              skills={[
                { name: "Microsoft Excel", level: 95 },
                { name: "AIRWAVES", level: 90 },
                { name: "EMSIS", level: 88 },
                { name: "Spectra MD", level: 85 },
                { name: "PowerPoint", level: 92 }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-number">04</span>
            <h2 className="section-title">Education</h2>
            <p className="section-subtitle">Academic background and qualifications</p>
          </div>
          <div className="education-grid">
            <EducationCard
              institution="NMIMS CDOE"
              degree="Master of Business Administration"
              field="Operations Management and Supervision"
              duration="2022 - 2024"
              icon="🎓"
              color="#6366f1"
            />
            
            <EducationCard
              institution="University of Mumbai"
              degree="Bachelor of Commerce"
              field="Accounting and Finance"
              duration="2012 - 2015"
              icon="📚"
              color="#8b5cf6"
            />
            
            <EducationCard
              institution="Kankavali College"
              degree="Higher Secondary Certificate"
              field="Business/Commerce"
              duration="2009 - 2011"
              icon="📖"
              color="#ec4899"
            />
            
            <EducationCard
              institution="St Ursula High School"
              degree="Secondary School Certificate"
              field="General Education"
              duration="1997 - 2009"
              icon="🏫"
              color="#06b6d4"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-number">05</span>
            <h2 className="section-title">Let's Connect</h2>
            <p className="section-subtitle">Ready to collaborate? Reach out and let's create something amazing</p>
          </div>
          <div className="contact-layout">
            <div className="contact-main">
              <h3>Get In Touch</h3>
              <p>
                I'm always interested in hearing about new opportunities, collaborations, 
                and conversations about media operations and planning strategies. Whether you have 
                a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-methods">
                <ContactCard
                  icon={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  }
                  title="Email"
                  value="gabrial.fernandes@example.com"
                  link="mailto:gabrial.fernandes@example.com"
                />
                
                <ContactCard
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  }
                  title="LinkedIn"
                  value="Connect with me"
                  link="#"
                />
                
                <ContactCard
                  icon={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  }
                  title="Location"
                  value="Mumbai, Maharashtra"
                  link="#"
                />
                
                <ContactCard
                  icon={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                    </svg>
                  }
                  title="Company"
                  value="Condé Nast India"
                  link="#"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <h3>Gabrial Fernandes</h3>
              <p>Planning Coordination Specialist</p>
              <p className="footer-tagline">Driving excellence in media operations</p>
            </div>
            <div className="footer-links">
              <div className="footer-section">
                <h4>Quick Links</h4>
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
                <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}>Experience</a>
                <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
              </div>
              <div className="footer-section">
                <h4>Connect</h4>
                <a href="#" className="footer-social">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  LinkedIn
                </a>
                <a href="mailto:gabrial.fernandes@example.com" className="footer-social">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Email
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Gabrial Fernandes. All rights reserved.</p>
            <p>Designed & Built with React</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {scrolled && (
        <button className="scroll-top" onClick={() => scrollToSection('home')} aria-label="Scroll to top">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 15l-6-6-6 6"/>
          </svg>
        </button>
      )}
    </div>
  );
}

// Reusable Components
const ExperienceCard = ({ title, company, duration, period, location, current, highlight, icon, responsibilities }) => (
  <div className="timeline-item">
    <div className="timeline-marker">
      <span className="timeline-icon">{icon}</span>
    </div>
    <div className="timeline-content">
      {current && <span className="current-badge">Current Position</span>}
      <h3>{title}</h3>
      <div className="exp-company">{company}</div>
      <div className="exp-meta">
        <span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          {duration} • {period}
        </span>
        <span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {location}
        </span>
      </div>
      {highlight && <div className="exp-highlight">⭐ {highlight}</div>}
      <ul className="exp-responsibilities">
        {responsibilities.map((resp, index) => (
          <li key={index}>{resp}</li>
        ))}
      </ul>
    </div>
  </div>
);

const SkillCategory = ({ icon, title, color, skills }) => (
  <div className="skill-card" style={{'--skill-color': color}}>
    <div className="skill-header">
      <span className="skill-icon">{icon}</span>
      <h3>{title}</h3>
    </div>
    <div className="skill-list">
      {skills.map((skill, index) => (
        <div key={index} className="skill-item">
          <div className="skill-info">
            <span className="skill-name">{skill.name}</span>
            <span className="skill-percent">{skill.level}%</span>
          </div>
          <div className="skill-bar">
            <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const EducationCard = ({ institution, degree, field, duration, icon, color }) => (
  <div className="edu-card" style={{'--edu-color': color}}>
    <div className="edu-icon-wrapper">
      <span className="edu-icon">{icon}</span>
    </div>
    <h3>{institution}</h3>
    <h4>{degree}</h4>
    <p>{field}</p>
    <div className="edu-duration">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
      {duration}
    </div>
  </div>
);

const ContactCard = ({ icon, title, value, link }) => (
  <a href={link} className="contact-card">
    <div className="contact-icon-wrapper">{icon}</div>
    <div className="contact-info">
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  </a>
);

export default App;