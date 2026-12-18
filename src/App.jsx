import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Section from './components/Section.jsx';
import Icon from './components/Icon.jsx';
import { LogoFull } from './components/Logo.jsx';
import ContactForm from './components/ContactForm.jsx';
import Certificates from './components/Certificates.jsx';
import {
  profile, about, services, education, experience, projects, skills, softSkills,
  languages, interests,
} from './data.js';

function useTheme() {
  const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme'); } catch { return null; }
  });
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);
  const dark = theme ? theme === 'dark' : systemDark();
  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
  };
  return [dark, toggle];
}

export default function App() {
  const [dark, toggleTheme] = useTheme();

  return (
    <>
      <Nav dark={dark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />

        <Section id="services" index="01" title="What I can do for you">
          <div className="services">
            {services.map(sv => (
              <article key={sv.title} className="card">
                <div className="icon"><Icon name={sv.icon} /></div>
                <h3>{sv.title}</h3>
                <p className="muted">{sv.text}</p>
                <ul className="checks">
                  {sv.points.map(pt => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="work" index="02" title="Selected work">
          <div className="timeline">
            {projects.map(p => (
              <article key={p.name} className="card">
                <p className="label">{p.org}</p>
                <h3>{p.name}</h3>
                {p.problem && <p className="problem"><strong>Challenge</strong>{p.problem}</p>}
                <p className="muted">{p.text}</p>
                {p.metrics && (
                  <dl className="metrics">
                    {p.metrics.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
                  </dl>
                )}
                {p.tags && <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>}
                {p.url && <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.url.includes('github.com') ? 'View on GitHub' : p.url.replace(/^https:\/\/|\/$/g, '')} <Icon name="external" size={14} /></a>}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" index="03" title="Experience">
          <ol className="timeline">
            {experience.map(job => (
              <li key={job.role} className="card">
                <p className="label">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="muted">{job.org}</p>
                <ul className="points">
                  {job.points.map(p => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="about" index="04" title="About me">
          <div className="about">
            <div className="about-text">
              {about.paragraphs.map(p => <p key={p}>{p}</p>)}
            </div>
            <ul className="highlights">
              {about.highlights.map(h => (
                <li key={h.value} className="card">
                  <strong>{h.value}</strong>
                  <span className="muted">{h.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="education" index="05" title="Education">
          <article className="card edu">
            <div>
              <p className="label">{education.level} · {education.period}</p>
              <h3>{education.degree}</h3>
              <p className="muted">{education.school}</p>
            </div>
            <p className="muted edu-project"><strong>Graduation project</strong>{education.project}</p>
          </article>
        </Section>

        <Section id="skills" index="06" title="Skills">
          <div className="skills">
            {skills.map(group => (
              <article key={group.title} className="card">
                <div className="icon"><Icon name={group.icon} /></div>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="soft">+ {softSkills.join(' · ')}</p>
        </Section>

        <Section id="certificates" index="07" title="Credentials">
          <Certificates />
        </Section>

        <Section className="two-col">
          <div>
            <header className="section-head"><span className="idx">08</span><h2>Languages</h2><span className="rule" /></header>
            <div className="card langs">
              {languages.map(l => (
                <div key={l.name}>
                  <div className="lang-row"><strong>{l.name}</strong><span className="muted">{l.level}</span></div>
                  <div className="bar"><i style={{ width: `${l.pct}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <header className="section-head"><span className="idx">09</span><h2>Interests</h2><span className="rule" /></header>
            <ul className="tags big">
              {interests.map(i => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="contact">
          <div className="contact">
            <div className="grid-bg" aria-hidden="true" />
            <div className="contact-intro">
              <p className="label">Contact</p>
              <h2>Need someone to turn your data into results?</h2>
              <p className="muted">I'm open to full-time roles and projects in AI, machine learning, data and industrial automation, as well as AI training. Send a message here or reach me directly.</p>
              <div className="contact-links">
                <a href={`mailto:${profile.email}`}><Icon name="mail" size={18} />{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={18} />LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="code" size={18} />GitHub</a>
                <a href={profile.cv} download="Anas_Eddanfor_CV.pdf"><Icon name="arrow" size={18} />Download CV</a>
                <a href={profile.cvAr} download="Anas_Eddanfor_CV_AR.pdf"><Icon name="arrow" size={18} />Download CV (Arabic)</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="wrap footer">
        <LogoFull className="logo-full" />
        <nav className="footer-links" aria-label="Profiles">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}
