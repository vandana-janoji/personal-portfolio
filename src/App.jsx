import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Database,
  Menu,
  Moon,
  Palette,
  Server,
  Sun,
  Wrench,
  X,
} from 'lucide-react'
import './App.css'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

const skills = [
  { number: '01', title: 'Frontend Development', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js'] },
  { number: '02', title: 'Backend Development', icon: Server, items: ['Python', 'Node.js', 'Express.js', 'FastAPI'] },
  { number: '03', title: 'Database', icon: Database, items: ['MySQL', 'MongoDB'] },
  { number: '04', title: 'Tools & Technologies', icon: Wrench, items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]

const projects = [
  {
    number: '01',
    title: 'Student Results API',
    description: 'A backend application for managing student records, subjects and marks, with automated percentage and grade calculation.',
    features: ['Student record management', 'Marks and result calculation', 'REST API integration'],
    stack: ['Node.js', 'Express.js', 'MySQL', 'REST API'],
    repository: 'https://github.com/vandanajanoji02-source/student--result-report-using-node-and-MySQL',
  },
  {
    number: '02',
    title: 'Social Media Web Application',
    description: 'A social web application exploring account authentication, posts, comments and backend API integration.',
    features: ['Registration and login', 'Post and comment management', 'JWT authentication'],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    repository: 'https://github.com/vandanajanoji02-source/social-media-web-app-using-node-and-mongodb',
  },
  {
    number: '03',
    title: 'MEAN Project Using APIs',
    description: 'A full-stack MEAN application that integrates APIs.',
    features: ['MEAN stack development', 'API integration', 'Full-stack application'],
    stack: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'REST APIs'],
    repository: 'https://github.com/vandanajanoji02-source/mean-project-using-APIs',
  },
  {
    number: '04',
    title: 'Smart Campus Placement Portal',
    description: 'A campus placement portal concept for organizing placement information and supporting student placement activities.',
    features: ['Placement information', 'Student-oriented interface', 'Campus workflow concept'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    repository: 'https://github.com/vandanajanoji02-source/campus-event-management',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      onClick={() => setTheme((value) => (value === 'light' ? 'dark' : 'light'))}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}

function LinkedInMark() {
  return <span className="linkedin-mark" aria-hidden="true">in</span>
}

function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Vandana Janoji home" onClick={closeMenu}>
          VJ<span>.</span>
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              className={activeSection === id ? 'active' : ''}
              href={`#${id}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            className="social-nav"
            href="https://github.com/vandanajanoji02-source"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Vandana's GitHub profile"
          >
            <Code2 size={16} />
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            className="social-nav"
            href="https://www.linkedin.com/in/vandana-janoji-874b5941a"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Vandana's LinkedIn profile"
          >
            <LinkedInMark />
            <span>LinkedIn</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            className="resume-nav"
            href="/resume/vandana-resume.pdf"
            download="Vandana-Janoji-Resume.pdf"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 700)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main>
        <section className="hero-section" id="home">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow"><span /> HELLO, I'M</p>
            <h1>VANDANA<br /><strong>JANOJI.</strong></h1>
            <p className="hero-title">BCA Student | Aspiring Full Stack Developer</p>
            <blockquote>"Learning, Building and Growing Through Technology."</blockquote>
            <p className="hero-description">I enjoy building responsive web applications, exploring modern technologies, and turning ideas into practical digital solutions.</p>
            <div className="hero-buttons">
              <a className="button primary" href="#projects">Explore My Projects <ArrowDown size={17} /></a>
              <a className="button secondary" href="/resume/vandana-resume.pdf" download="Vandana-Janoji-Resume.pdf">
                Download Resume
              </a>
            </div>
            <div className="social-row">
              <a href="https://github.com/vandanajanoji02-source" target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub <ArrowUpRight size={15} /></a>
              <a href="https://www.linkedin.com/in/vandana-janoji-874b5941a" target="_blank" rel="noreferrer"><LinkedInMark /> LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </motion.div>
          <motion.div className="hero-portrait" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12 }}>
            <div className="portrait-frame">
              <img
                src="/images/vandana-profile.png"
                alt="Vandana Janoji"
                width="303"
                height="371"
                loading="eager"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                  event.currentTarget.nextElementSibling.style.display = 'grid'
                }}
              />
              <div className="portrait-fallback">VJ</div>
            </div>
            <div className="portrait-caption"><span>01</span><p>Developer in progress</p></div>
          </motion.div>
        </section>

        <motion.section id="about" className="about-section section" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="section-heading">
            <p className="eyebrow"><span /> A LITTLE ABOUT ME</p>
          </div>
          <div className="about-grid">
            <h2>Curious by nature.<br />Driven by <em>technology.</em></h2>
            <div className="about-copy">
              <p>I’m a BCA student with a strong interest in software development and modern web technologies.</p>
              <p>I enjoy learning how applications work, understanding frontend and backend development, and building practical projects.</p>
              <p>My learning journey focuses on improving my programming skills, understanding real-world development concepts, and continuously exploring new technologies.</p>
              <div className="learning-line">LEARN. <span /> BUILD. <span /> EXPLORE. <span /> IMPROVE.</div>
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" className="skills-section section" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <div className="section-heading split-heading">
            <div><p className="eyebrow"><span /> MY TOOLKIT</p><h2>TECHNOLOGIES I WORK WITH</h2></div>
            <p>Tools and technologies I'm learning and using to build practical applications.</p>
          </div>
          <div className="skills-grid">
            {skills.map(({ number, title, icon: Icon, items }) => (
              <article className="skill-category" key={title}>
                <div className="skill-category-head"><span>{number}</span><Icon size={22} /></div>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </motion.section>

        <section id="projects" className="projects-section section">
          <div className="section-heading split-heading">
            <div><p className="eyebrow"><span /> SELECTED WORK</p><h2>Things I've Been Building.</h2></div>
            <p>A selection of projects exploring frontend, backend and database concepts.</p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <motion.article
                className="project-item"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.65 }}
              >
                <div className="project-info">
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <p className="project-kicker">PROJECT {project.number}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  </div>
                  <aside className="project-aside" aria-label={`${project.title} technologies and repository`}>
                    <p className="project-aside-label">BUILT WITH</p>
                    <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                    {project.repository ? (
                      <a className="repo-pending repo-link" href={project.repository} target="_blank" rel="noreferrer">
                        <Code2 size={15} /> View repository <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="repo-pending"><Code2 size={15} /> Repository link not added</span>
                    )}
                  </aside>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section id="education" className="education-section section" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="section-heading"><p className="eyebrow"><span /> MY ACADEMIC JOURNEY</p></div>
          <div className="education-layout">
            <p className="education-year">CURRENT</p>
            <div>
              <h2>Bachelor of Computer Applications</h2>
              <p>KLE's SSMS BCA College, Athani.</p>
            </div>
            <div className="education-mark">BCA</div>
          </div>
        </motion.section>

        <motion.section id="certifications" className="certifications-section section" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="section-heading split-heading">
            <div><p className="eyebrow"><span /> LEARNING & CERTIFICATIONS</p><h2>Areas of Practice</h2></div>
            <p>Certification details can be added here as they are completed.</p>
          </div>
          <div className="cert-list">
            {[['01', 'Frontend Development', Code2], ['02', 'Backend Development', Server], ['03', 'UI/UX Design', Palette]].map(([number, title, Icon]) => (
              <article key={title}><span>{number}</span><Icon size={24} /><h3>{title}</h3><p>Details to be added</p><ArrowUpRight size={18} /></article>
            ))}
          </div>
        </motion.section>

        <motion.section id="contact" className="contact-section section" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <div className="section-heading"><p className="eyebrow"><span /> LET'S CONNECT</p></div>
          <div className="contact-grid">
            <div className="contact-copy">
              <h2>Have an opportunity,<br />idea, or project in mind?</h2>
              <p>Let’s connect and discuss.</p>
              <div className="contact-links">
                <a href="https://github.com/vandanajanoji02-source" target="_blank" rel="noreferrer"><Code2 size={18} /><span><small>GitHub</small>vandana...<ArrowUpRight size={14} /></span></a>
                <a href="https://www.linkedin.com/in/vandana-janoji-874b5941a" target="_blank" rel="noreferrer"><LinkedInMark /><span><small>LinkedIn</small>Vandana Janoji<ArrowUpRight size={14} /></span></a>
                <div><small>Email</small><span>To be added</span></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </motion.section>
      </main>

      <footer>
        <div className="footer-main"><a className="brand" href="#home">VJ<span>.</span></a><p>BCA Student | Aspiring Full Stack Developer</p><nav><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav></div>
        <div className="footer-bottom"><p>© 2026 Vandana Janoji. All rights reserved.</p><div className="footer-social-links"><a href="https://github.com/vandanajanoji02-source" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/vandana-janoji-874b5941a" target="_blank" rel="noreferrer">LinkedIn</a></div></div>
      </footer>
      {showTop && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button>}
    </>
  )
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!values.email.trim()) nextErrors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Please enter a valid email address.'
    if (!values.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!values.message.trim()) nextErrors.message = 'Please enter a message.'
    setErrors(nextErrors)
  }

  const change = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }))

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <label>Name<input name="name" value={values.name} onChange={change} aria-invalid={Boolean(errors.name)} /></label>
        <label>Email<input name="email" type="email" value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} /></label>
      </div>
      {errors.name && <p className="form-error">{errors.name}</p>}
      {errors.email && <p className="form-error">{errors.email}</p>}
      <label>Subject<input name="subject" value={values.subject} onChange={change} aria-invalid={Boolean(errors.subject)} /></label>
      {errors.subject && <p className="form-error">{errors.subject}</p>}
      <label>Message<textarea name="message" rows="5" value={values.message} onChange={change} aria-invalid={Boolean(errors.message)} /></label>
      {errors.message && <p className="form-error">{errors.message}</p>}
      <button className="button primary" type="submit">Send Message <ArrowUpRight size={17} /></button>
      <p className="form-notice">The contact form submission service is not configured yet. Please use the links above to connect.</p>
    </form>
  )
}

export default App
