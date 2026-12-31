import { useState } from 'react'
import { motion } from 'framer-motion'
import  img  from "./Profile.jpg"
import {
  ArrowUp, ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X,
  Code2, Database, Layers3, Server, ExternalLink, Download, Sparkles,
  GraduationCap, BriefcaseBusiness, Terminal, CheckCircle2
} from 'lucide-react'

const profile = {
  name: 'Santosh T.',
  role: 'Java Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'stbhosgi@gmail.com', 
  github: 'https://github.com/santosh9611',
  linkedin: 'https://www.linkedin.com/in/santosh9611/',
  resume: 'Resume.pdf',
}

const skills = [
  { title: 'Backend', icon: Server, items: ['Java', 'Advanced Java', 'Spring Boot', 'REST APIs', 'Hibernate / JPA'] },
  { title: 'Frontend', icon: Layers3, items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'] },
  { title: 'Database', icon: Database, items: ['MySQL', 'SQL', 'Relational modelling', 'MongoDB (learning)'] },
  { title: 'Tools & foundations', icon: Terminal, items: ['Git & GitHub', 'Postman', 'OOP', 'JDBC', 'Problem solving'] },
]

const projects = [
  {
    number: '01',
    name: 'Hospital Management System',
    type: 'Healthcare workflow application',
    status: 'In progress',
    description: 'A role-based application focused on patient records and core hospital workflows, with a React frontend and Spring Boot REST API.',
    stack: ['React', 'Spring Boot', 'REST API', 'DTO Validation', 'MySQL'],
    impact: 'Includes patient CRUD workflows and a layered API design.',
    github: 'https://github.com/santosh9611',
  },
  {
    number: '02',
    name: 'money®note',
    type: 'Personal finance management',
    status: 'In development',
    description: 'A full-stack money management application concept for tracking income, expenses, budgets and monthly financial summaries.',
    stack: ['React', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'MySQL'],
    impact: 'Designed around secure authentication, email verification and clear financial insights.',
    github: 'https://github.com/santosh9611',
  },
  {
    number: '03',
    name: 'CollabSpace',
    type: 'Collaborative document platform',
    status: 'Planned / building',
    description: 'A planned collaborative workspace for creating and managing shared documents, with an emphasis on clean architecture and dependable APIs.',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
    impact: 'Planned as a deeper full-stack project demonstrating application architecture.',
    github: 'https://github.com/santosh9611',
  },
  {
    number: '04',
    name: 'Smart Queue & Appointment',
    type: 'Service operations platform',
    status: 'Concept',
    description: 'A proposed queue and appointment management system to reduce manual coordination and make service visits easier to manage.',
    stack: ['React', 'Spring Boot', 'REST API', 'MySQL'],
    impact: 'Project concept focused on practical scheduling and queue visibility.',
    github: 'https://github.com/santosh9611',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = ['About', 'Skills', 'Projects', 'Education', 'Contact']
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SANTOSH T<span className="brand-muted">/DEV</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}>Hello, I'm</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .7 }}>Santosh <span>T.</span></motion.h1>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: .7 }}>Java Full Stack <em>Developer.</em></motion.h2>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>I build practical web applications by connecting clean, responsive user interfaces with reliable Java backend services.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={profile.resume} download><Download size={16} /> Download résumé</a>
            </motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
              <span><MapPin size={15} /> {profile.location}</span><span className="meta-divider" /><span>2026 B.E graduate</span>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .25, duration: .8 }}>
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="portrait-frame">
              <img src={img} alt="Santosh T. professional profile" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'grid' }} />
              <div className="portrait-fallback">ST<span>.</span></div>
              <div className="portrait-overlay"><span>JAVA FULL STACK</span><strong>Building with purpose.</strong></div>
            </div>
            <div className="float-card float-card-top"><Code2 size={17} /><span>Full-stack mindset</span></div>
            <div className="float-card float-card-bottom"><span className="mini-status" /> Learning. Building. Improving.</div>
            <div className="visual-caption">01 / DEVELOPER PROFILE</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section id="about" className="section-wrap content-section">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Engineering ideas into <span className="gradient-text">useful software.</span></>} detail="A curious developer focused on building strong full-stack fundamentals and turning them into practical applications." />
          <div className="about-grid">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-card about-main">
              <span className="card-index">01 — PROFILE</span>
              <h3>Learning the why.<br /><span>Building the how.</span></h3>
              <p>I am a 2026 B.E graduate from Government Engineering College, Talkal, Koppal. My current focus is Java full-stack development: designing REST APIs with Spring Boot, working with relational data, and creating responsive interfaces with React.</p>
              <p>I value readable code, steady improvement and projects that solve understandable real-world problems. I am looking for an entry-level opportunity where I can contribute, learn from experienced engineers and grow as a developer.</p>
              <div className="about-tags"><span>Problem solving</span><span>Continuous learning</span><span>Team collaboration</span></div>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-side">
              <div className="stat-card"><span className="stat-label">EDUCATION</span><strong>2026</strong><span>B.Tech graduate</span></div>
              <div className="stat-card"><span className="stat-label">ACADEMIC SCORE</span><strong>8.2<span className="stat-unit"> CGPA</span></strong><span>As provided in my education details</span></div>
              <div className="quote-card"><Sparkles size={18} /><p>“Strong fundamentals. Thoughtful execution. Continuous growth.”</p><span>MY DEVELOPMENT APPROACH</span></div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>The technologies I <span className="gradient-text">work with.</span></>} detail="A practical stack centered on Java full-stack development. Skill levels are intentionally not represented as percentages." />
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon
              return <motion.article key={group.title} className="skill-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="card-index">0{i + 1}</span></div>
                <h3>{group.title}</h3><div className="skill-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>
            })}
          </div>
          <div className="learning-strip"><span className="learning-icon"><Sparkles size={17} /></span><div><strong>Currently strengthening</strong><p>Spring Boot fundamentals, REST API design, Spring Data JPA, MySQL, React and placement-focused DSA.</p></div></div>
        </section>

        <section id="projects" className="section-wrap content-section">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Projects with a <span className="gradient-text">purpose.</span></>} detail="A transparent snapshot of projects at different stages. Open the linked GitHub profile for repositories as they become available." />
          <div className="projects-list">
            {projects.map((project, i) => <motion.article key={project.number} className="project-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <div className="project-heading"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div><span className={`status-pill ${project.status === 'In progress' || project.status === 'In development' ? 'status-active' : ''}`}>{project.status}</span></div>
                <p>{project.description}</p>
                <div className="project-impact"><CheckCircle2 size={15} />{project.impact}</div>
                <div className=""flex flex-wrap gap-2">{project.stack.map((t) =>( <span key={t} className="rounded-fall border px-3 py-1 text-sm">{t}</span>))}</div>
              </div>
              <a className="project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`Open GitHub for ${project.name}`}><ArrowUpRight size={20} /></a>
            </motion.article>)}
          </div>
        </section>

        <section id="education" className="section-wrap content-section">
          <SectionHeading eyebrow="EDUCATION" title={<>The foundation behind <span className="gradient-text">the code.</span></>} />
          <motion.div className="education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="education-icon"><GraduationCap size={26} /></div>
            <div className="education-info"><span className="project-type">BACHELOR OF ENGINEERING · 2026</span><h3>Government Engineering College, Talkal</h3><p>Koppal, Karnataka</p></div>
            <div className="education-score"><strong>8.2</strong><span>CGPA</span></div>
          </motion.div>
        </section>

        <section id="contact" className="section-wrap content-section contact-section">
          <div className="contact-panel">
            <div className="contact-glow" />
            <div className="contact-content">
              <span className="eyebrow"><span className="eyebrow-dot" /> HAVE A ROLE IN MIND?</span>
              <h2>Let's build something <span className="gradient-text">meaningful.</span></h2>
              <p>I am interested in entry-level Java Developer and Java Full Stack Developer opportunities. If my profile matches your team, I would be glad to connect.</p>
              <a className="button button-primary" href={`mailto:${profile.email}?subject=Java%20Full%20Stack%20Developer%20Opportunity`}>Get in touch <ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={18} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={16} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GITHUB</small>github.com/santosh9611</span><ArrowUpRight size={16} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LINKEDIN</small>linkedin.com/in/santosh9611</span><ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">S<span>.</span></span><span>SANTOSH<span className="brand-muted">/DEV</span></span></a><span>Designed & built with intention · © {new Date().getFullYear()} Santosh T.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUp size={14} /></a></footer>
    </div>
  )
}

export default App
