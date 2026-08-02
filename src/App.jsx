import React from 'react'
import { 
  Mail, 
  Terminal, 
  Database, 
  Layout, 
  Server,
  Code2,
  ExternalLink,
  Award
} from 'lucide-react'
import './App.css'

const Github = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
)

const Linkedin = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
)

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-logo">Badrinath.</div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#cp" className="nav-link">CP Stats</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-fade-in">
            <span className="hero-greeting">Hi, I'm Badrinath Chittanoori</span>
            <h1 className="hero-title">
              I build <span className="gradient-text">scalable software</span> solutions.
            </h1>
            <h2 className="hero-subtitle">Full-Stack Developer & Competitive Programmer</h2>
            <p className="hero-desc">
              Computer Science Engineering undergraduate with strong problem-solving skills and hands-on experience in full-stack web development. Passionate about enhancing technical expertise through competitive programming and building impactful projects.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a href="mailto:badrinath8910@gmail.com" className="btn btn-outline">
                <Mail size={20} /> Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Education */}
      <section id="about">
        <div className="container">
          <h2 className="section-title"><span className="gradient-text">Education</span></h2>
          <div className="education-timeline glass-panel animate-fade-in" style={{ padding: '2rem' }}>
            
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2023 - 2027</span>
                <h3 className="timeline-title">B.Tech in Computer Science and Engineering</h3>
                <p className="timeline-subtitle">CVR COE, Hyderabad</p>
                <div className="timeline-score">CGPA: 8.26 / 10</div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2021 - 2023</span>
                <h3 className="timeline-title">Intermediate (MPC)</h3>
                <p className="timeline-subtitle">Trividyaa Junior College, Hyderabad</p>
                <div className="timeline-score">Percentage: 95%</div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2021</span>
                <h3 className="timeline-title">Secondary School Certificate (SSC)</h3>
                <p className="timeline-subtitle">Sri Chaitanya School, Hyderabad</p>
                <div className="timeline-score">CGPA: 10 / 10</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills">
        <div className="container">
          <h2 className="section-title"><span className="gradient-text">Technical Skills</span></h2>
          
          <div className="skills-grid">
            <div className="skill-category glass-panel">
              <h3 className="skill-category-title"><Terminal size={24} color="var(--accent-1)" /> Programming</h3>
              <div className="skill-tags">
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C</span>
                <span className="skill-tag">Kotlin</span>
                <span className="skill-tag">SQL</span>
              </div>
            </div>

            <div className="skill-category glass-panel">
              <h3 className="skill-category-title"><Layout size={24} color="var(--accent-2)" /> Web Tech</h3>
              <div className="skill-tags">
                <span className="skill-tag">HTML/CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React.js</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Express.js</span>
                <span className="skill-tag">Bootstrap</span>
              </div>
            </div>

            <div className="skill-category glass-panel">
              <h3 className="skill-category-title"><Server size={24} color="var(--accent-1)" /> Backend</h3>
              <div className="skill-tags">
                <span className="skill-tag">Spring Boot</span>
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">JWT</span>
                <span className="skill-tag">MVC Architecture</span>
              </div>
            </div>

            <div className="skill-category glass-panel">
              <h3 className="skill-category-title"><Database size={24} color="var(--accent-2)" /> Databases</h3>
              <div className="skill-tags">
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">Database Design</span>
                <span className="skill-tag">Query Optimization</span>
              </div>
            </div>
            
            <div className="skill-category glass-panel">
              <h3 className="skill-category-title"><Code2 size={24} color="var(--accent-1)" /> AI/ML</h3>
              <div className="skill-tags">
                <span className="skill-tag">ML Fundamentals</span>
                <span className="skill-tag">Pandas</span>
                <span className="skill-tag">NumPy</span>
                <span className="skill-tag">Data Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <div className="container">
          <h2 className="section-title"><span className="gradient-text">Academic Projects</span></h2>
          
          <div className="projects-grid">
            <div className="project-card glass-panel">
              <div className="project-header">
                <h3 className="project-title">Online Attendance Management</h3>
                <a href="#" className="nav-link"><ExternalLink size={20} /></a>
              </div>
              <p className="project-desc">
                Developed a web-based attendance management system to automate attendance tracking and reduce manual effort. Implemented secure authentication, database-driven attendance records, and mechanisms to minimize proxy attendance. Designed a responsive user interface and streamlined attendance monitoring for students and faculty.
              </p>
              <div className="project-tech">
                <span className="project-tech-tag">MongoDB</span>
                <span className="project-tech-tag">Express.js</span>
                <span className="project-tech-tag">React</span>
                <span className="project-tech-tag">Node.js</span>
              </div>
            </div>

            <div className="project-card glass-panel">
              <div className="project-header">
                <h3 className="project-title">ProConnect</h3>
                <a href="#" className="nav-link"><ExternalLink size={20} /></a>
              </div>
              <p className="project-desc">
                Developed a full-stack professional networking platform that enables users to create profiles, connect with professionals, share updates, and expand their professional network. Implemented secure user authentication, profile management, real-time interactions, and responsive UI design. Focused on scalability and user engagement.
              </p>
              <div className="project-tech">
                <span className="project-tech-tag">MERN Stack</span>
                <span className="project-tech-tag">Authentication</span>
                <span className="project-tech-tag">Scalable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Programming & Achievements */}
      <section id="cp">
        <div className="container">
          <h2 className="section-title"><span className="gradient-text">Competitive Programming</span></h2>
          
          <div className="cp-stats">
            <div className="cp-card glass-panel">
              <div className="cp-platform">LeetCode</div>
              <div className="cp-rating leetcode">1917</div>
              <a href="https://leetcode.com/u/badrinath8910" target="_blank" rel="noreferrer" className="cp-link">View Profile</a>
            </div>
            
            <div className="cp-card glass-panel">
              <div className="cp-platform">CodeChef</div>
              <div className="cp-rating codechef">1594</div>
              <a href="https://codechef.com/users/badri8910" target="_blank" rel="noreferrer" className="cp-link">View Profile</a>
            </div>
            
            <div className="cp-card glass-panel">
              <div className="cp-platform">Codeforces</div>
              <div className="cp-rating codeforces">1208</div>
              <a href="https://codeforces.com/profile/Badrinath8910" target="_blank" rel="noreferrer" className="cp-link">View Profile</a>
            </div>
          </div>

          <div style={{ marginTop: '4rem' }} className="glass-panel">
            <div style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Award color="var(--accent-2)" /> Achievements & Certifications
              </h3>
              <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <li>Qualified for <strong>Round 2 of Megathon 2025</strong> conducted by IIIT Hyderabad.</li>
                <li>Solved hundreds of Data Structures and Algorithms problems across multiple platforms.</li>
                <li><strong>DSA Certification</strong> — Smart Interviews</li>
                <li><strong>Cloud Security Fundamentals</strong> — Zscaler</li>
                <li><strong>Networking Fundamentals</strong> — Juniper Networks</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
              <Linkedin size={20} />
            </a>
            <a href="mailto:badrinath8910@gmail.com" className="social-link">
              <Mail size={20} />
            </a>
          </div>
          <p className="footer-text">
            © {new Date().getFullYear()} Badrinath Chittanoori.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
