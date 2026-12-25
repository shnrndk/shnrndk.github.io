import { technologyIcons } from './icons'
import { useEffect, useRef, useState, Fragment, type ReactNode } from 'react'
import { animate } from 'motion'
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  MapPin,
  Mail,
  Copy,
  Menu,
  X,
  Github,
  Linkedin,
  GraduationCap,
  Check,
  ChevronDown,
  CodeXml,
  Boxes,
  FlaskConical,
  Brain,
  Smartphone,
  Layers,
  Cloud,
  Database,
} from 'lucide-react'
import {
  person,
  links,
  achievements,
  papers,
  highlights,
  skills,
  jobs,
  degrees,
  research,
  interests,
} from './profile'
import sketch from './sketch.svg?raw'
import { animateSketch } from './camera'

const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['research', 'Research'],
  ['publication', 'Publications'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]
const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id)!)
    const update = (event?: Event) => {
      const last =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      const visible = sections
        .filter(
          (section) =>
            section.getBoundingClientRect().top <=
            Math.min(190, innerHeight * 0.35),
        )
        .pop()
      const id = last ? 'contact' : visible?.id || 'home'
      setActive(id)
      // Clear an old section fragment when visitors manually return to the top.
      if (
        event?.type === 'scroll' &&
        window.scrollY < 2 &&
        location.hash &&
        !['#home', '#top', '#main'].includes(location.hash) &&
        document.readyState === 'complete'
      ) {
        history.replaceState(null, '', '#home')
      }
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const outside = (e: Event) => {
      if (!(e.target as Element).closest('header')) setOpen(false)
    }
    const resize = () => {
      if (innerWidth > 970) setOpen(false)
      update()
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', outside)
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', resize)
    update()
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', outside)
      removeEventListener('scroll', update)
      removeEventListener('resize', resize)
    }
  }, [open])
  return (
    <header
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false)
      }}
    >
      <div className="wrap bar flex items-center justify-between">
        <a className="signature" href="#home" onClick={() => setOpen(false)}>
          {person.signature}
        </a>
        <button
          ref={toggle}
          className="menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="sections"
          aria-label="Main"
          className={open ? 'open' : ''}
          onClick={() => setOpen(false)}
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          {person.cv && (
            <a href={person.cv} className="button resume">
              Resume <ArrowUpRight />
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
function Medium() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="7" cy="12" rx="7" ry="7" />
      <ellipse cx="18" cy="12" rx="3" ry="6.5" />
      <ellipse cx="23" cy="12" rx="1" ry="6" />
    </svg>
  )
}
const icons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  'Google Scholar': GraduationCap,
  Medium,
  Email: Mail,
}
function Socials() {
  return (
    <div className="socials flex flex-wrap items-center">
      {(Object.keys(links) as Array<keyof typeof links>).map((key) => {
        const Icon = icons[key]
        return (
          <a href={links[key]} aria-label={key} title={key} key={key}>
            <Icon />
          </a>
        )
      })}
    </div>
  )
}
function Advisor() {
  return <a href={person.advisorUrl}>{person.advisor}</a>
}
function Hero({ available }: { available: boolean }) {
  return (
    <section id="home" aria-labelledby="name">
      <div className="hero">
        <div className="intro">
          {available && (
            <p className="availability">
              Open to {person.internship.season} internships
            </p>
          )}
          <h1 id="name">{person.name}</h1>
          <p className="role">{person.role}</p>
          <p className="lead">{person.intro}</p>
          <div className="actions flex flex-wrap items-center">
            <a className="button primary" href="#research">
              View my research <ArrowDown />
            </a>
            {person.cv && (
              <a
                className="button"
                download="Sahan-Kalutarage-CV.pdf"
                href={person.cv}
              >
                Download CV <Download />
              </a>
            )}
            <a className="textlink" href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <Socials />
        </div>
        <div className="portrait">
          <svg aria-hidden="true" viewBox="0 0 500 500" className="nodes">
            <g fill="none" stroke="currentColor" strokeWidth="1.1">
              <path d="M202 103 317 10 391 40 473 20 488 115 446 171 482 231 412 280M317 10 446 171 473 20M391 40 488 115M473 20 297 173M25 248 57 321 8 377 38 463 115 485 171 436 224 417M25 248 8 377 171 436 38 463 57 321 115 485 141 380" />
            </g>
            {[
              [317, 10],
              [391, 40],
              [473, 20],
              [488, 115],
              [446, 171],
              [482, 231],
              [25, 248],
              [57, 321],
              [8, 377],
              [38, 463],
              [115, 485],
              [171, 436],
              [224, 417],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={i % 3 === 0 ? 5 : 3.2}
                fill={['#5e7ade', '#47b4cf', '#9680db'][i % 3]}
              />
            ))}
          </svg>
          <img
            alt={person.name}
            width="1000"
            height="1000"
            fetchPriority="high"
            src="./sahan-1000.webp"
            srcSet="./sahan-512.webp 512w, ./sahan-1000.webp 1000w"
            sizes="(max-width: 760px) 70vw, 400px"
          />
          <p className="location flex items-center justify-center gap-1.5">
            <MapPin size={15} />
            {person.city}
          </p>
        </div>
      </div>
      <Highlights />
      <a href="#about" aria-label="Scroll to About" className="scroll">
        <ChevronDown />
      </a>
    </section>
  )
}
function Highlights() {
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!motionOK() || !window.IntersectionObserver) return
    const io = new IntersectionObserver((entries) => {
      if (
        !entries[0].isIntersecting ||
        !document.querySelector('.welcome')?.hasAttribute('hidden')
      )
        return
      io.disconnect()
      row.current?.querySelectorAll('b').forEach((el, i) => {
        animate(
          el,
          { y: [6, 0], opacity: [0.65, 1] },
          { duration: 0.3, delay: i * 0.04 },
        )
      })
    })
    const start = () => io.observe(row.current!)
    const intro = document.querySelector('.welcome')!
    const observer = new MutationObserver(start)
    if (intro.hasAttribute('hidden')) start()
    else
      observer.observe(intro, { attributes: true, attributeFilter: ['hidden'] })
    return () => {
      io.disconnect()
      observer.disconnect()
    }
  }, [])
  return (
    <div ref={row} className="stats">
      {highlights.map(([num, label, id]) => (
        <a key={label} href={'#' + id}>
          <b>{num}</b>
          {label}
        </a>
      ))}
    </div>
  )
}
function Heading({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h2>
      <span>{n}</span>
      {children}
    </h2>
  )
}
function About({ available }: { available: boolean }) {
  return (
    <section id="about" className="section">
      <Heading n="01">About me</Heading>
      <div className="about-grid">
        <div className="prose">
          <p>
            I’m a Computer Science PhD student at The University of Texas at San
            Antonio, advised by <Advisor />. I divide my time equally between
            research and teaching. My work in software engineering explores how
            artificial intelligence can help us test software and how to check
            whether those tests actually catch mistakes.
          </p>
          <p>
            At WSO2, I spent more than two years building API management
            software, first as a Software Engineer and then as a Senior Software
            Engineer. Debugging production issues meant tracing requests through
            backend services, reproducing failures and writing tests to keep
            them from recurring.
          </p>
          <p>
            I earned my BSc (Honours) in Computer Science at the University of
            Colombo School of Computing in Sri Lanka. I contributed to{' '}
            <a href="#gsoc">Google Summer of Code in 2021</a> and co-authored
            papers at <a href="#icter">ICTer 2022</a> and{' '}
            <a href="#raid">RAID 2026</a>.
          </p>
          {available && (
            <p>
              I’m looking for a {person.internship.season} internship in
              software engineering, applied AI or software engineering research.
            </p>
          )}
        </div>
        <aside>
          <h3>Research interests</h3>
          <div className="tags">
            {interests.map(([label, id]) => (
              <a key={label} href={'#' + id}>
                {label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
function Experience() {
  return (
    <section id="experience" className="section">
      <Heading n="02">Experience</Heading>
      <div className="timeline">
        {jobs.map((job) => (
          <article key={job.id} id={job.id}>
            <img
              loading="lazy"
              src={'./logos/' + job.logo}
              alt=""
              className="logo"
              width="56"
              height="56"
            />
            <div className="job-title">
              <h3>{job.url ? <a href={job.url}>{job.org} ↗</a> : job.org}</h3>
              <span>{job.city}</span>
            </div>
            {job.roles.map(([title, date]) => (
              <div className="job-role" key={title}>
                <strong>{title}</strong>
                <span>{date}</span>
              </div>
            ))}
            <div className="prose">
              {job.points.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {job.tools && (
              <details>
                <summary>Technologies</summary>
                <p>{job.tools}</p>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
function Research() {
  useEffect(
    () => animateSketch(document.querySelector<SVGSVGElement>('#sketch')!),
    [],
  )
  return (
    <section id="research" className="section">
      <Heading n="03">Research</Heading>
      <div className="pair">
        {research.map((r) => (
          <article key={r.id} id={r.id} className="card">
            <div>
              <p className="kicker">{r.label}</p>
              <h3>{r.title}</h3>
              <p className="question">{r.question}</p>
              <p>{r.text}</p>
              {r.more && (
                <details>
                  <summary>Research tools</summary>
                  <p>{r.more}</p>
                </details>
              )}
              {r.id === 'ipv4' && (
                <a className="textlink" href="#icter">
                  Read the paper <ArrowDown />
                </a>
              )}
            </div>
            {r.id === 'ar' && (
              <figure>
                <div dangerouslySetInnerHTML={{ __html: sketch }} />
                <figcaption>
                  What should stay fixed when the camera moves?
                </figcaption>
              </figure>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
function Publications() {
  return (
    <section id="publication" className="section">
      <div className="section-top">
        <Heading n="04">Publications</Heading>
        <a className="button" href={links['Google Scholar']}>
          Google Scholar <ArrowUpRight />
        </a>
      </div>
      {papers.map((p) => (
        <article id={p.id} className="paper card" key={p.id}>
          <span className="kicker">{p.short}</span>
          <div>
            <h3>
              <a href={'https://doi.org/' + p.doi}>
                {p.title} <ArrowUpRight />
              </a>
            </h3>
            <p>
              {p.authors.map((a, i) => (
                <Fragment key={a}>
                  {i > 0 ? ', ' : ''}
                  {a === person.author ? <strong>{a}</strong> : a}
                </Fragment>
              ))}
            </p>
            <p className="venue">
              {p.venue}
              <br />
              {p.details}
            </p>
            <p>{p.summary}</p>
            <div className="paper-links flex flex-wrap gap-x-6 gap-y-2">
              <a href={'https://doi.org/' + p.doi}>DOI ↗</a>
              <a href={p.extra[1]}>{p.extra[0]} ↗</a>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
function Education() {
  return (
    <section id="education" className="section">
      <Heading n="05">Education</Heading>
      <div className="pair">
        {degrees.map((d, i) => (
          <article key={d.school} className="card">
            <div className="flex items-center gap-4">
              <img
                className="logo"
                width="52"
                height="52"
                loading="lazy"
                alt=""
                src={'./logos/' + d.logo}
              />
              <strong>{d.school}</strong>
            </div>
            <h3>{d.degree}</h3>
            <p className="venue">
              {d.dates}
              <br />
              {d.record}
            </p>
            {i === 0 ? (
              <p>
                Advised by <Advisor />. {d.note}
              </p>
            ) : (
              <p>
                My thesis was <a href="#ipv4">{d.note}</a>.
              </p>
            )}
          </article>
        ))}
      </div>
      <Skills />
      <h3 className="subhead">Achievements &amp; community</h3>
      <div className="achievements">
        {achievements.map(([year, title, id]) => (
          <a key={title} href={id === 'education' ? '#community' : '#' + id}>
            <span>{year}</span>
            {title}
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
      <p className="venue" id="community">
        I was a member of the UCSC ISACA Student Group from 2018 to 2022 and
        volunteered at iHack 4.0 and 5.0.
      </p>
    </section>
  )
}
const categories = [
  CodeXml,
  Boxes,
  FlaskConical,
  Brain,
  Smartphone,
  Layers,
  Cloud,
  Database,
]
function Skills() {
  const [filter, setFilter] = useState('All')
  return (
    <div id="skills">
      <h3 className="subhead">Technical skills</h3>
      <div
        className="filters flex flex-wrap gap-2"
        aria-label="Filter skills"
        role="group"
      >
        {['All', ...Object.keys(skills)].map((name, i) => {
          const Icon = categories[i - 1]
          return (
            <button
              key={name}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {Icon && <Icon size={16} />}
              {name}
            </button>
          )
        })}
      </div>
      <div className="skill-list" aria-live="polite">
        {Object.entries(skills)
          .filter(([k]) => filter === 'All' || filter === k)
          .map(([k, list]) => (
            <div key={k}>
              <strong>{k}</strong>
              <div className="tags">
                {list.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(filter === 'All' ? k : 'All')}
                    title={
                      filter === 'All'
                        ? 'Show only ' + k
                        : 'Show all categories'
                    }
                  >
                    {technologyIcons[t] && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d={technologyIcons[t]} />
                      </svg>
                    )}
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
function Contact({ available }: { available: boolean }) {
  const [status, setStatus] = useState('')
  const email = useRef<HTMLAnchorElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email)
      setStatus('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(email.current!)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setStatus(
        document.execCommand('copy')
          ? 'Copied'
          : 'Email selected. Copy manually.',
      )
    }
    window.setTimeout(() => setStatus(''), 2400)
  }
  return (
    <section id="contact" className="section">
      <Heading n="06">Contact</Heading>
      <h3>Let’s Build Something Meaningful.</h3>
      <p>
        I’m interested in software engineering, applied AI and research
        collaborations.
        {available &&
          ' I’m also looking for ' +
            person.internship.season +
            ' internships.'}{' '}
        If you have a role or research question in mind, I’d like to hear from
        you.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a ref={email} className="email" href={links.Email}>
          {person.email}
        </a>
        <button className="copy" aria-label="Copy email address" onClick={copy}>
          {status === 'Copied' ? <Check /> : <Copy />}
        </button>
        <span role="status">{status}</span>
      </div>
      <p className="location flex items-center gap-2">
        <MapPin size={16} />
        {person.city}, United States
      </p>
      <div className="flex flex-wrap gap-5">
        <a href={links.LinkedIn}>LinkedIn</a>
        <a href={links.GitHub}>GitHub</a>
        <a href={links['Google Scholar']}>Google Scholar</a>
        <a href="https://www.npmjs.com/~shnrndk">npm</a>
      </div>
    </section>
  )
}
export default function App() {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    setAvailable(Date.now() < Date.parse(person.internship.until + 'T00:00:00'))
    document.documentElement.classList.add('ready')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle('in-view', e.isIntersecting),
        ),
      { rootMargin: '0px 0px -10%' },
    )
    document
      .querySelectorAll('.timeline article')
      .forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main className="wrap" id="main">
        <Hero available={available} />
        <About available={available} />
        <Experience />
        <Research />
        <Publications />
        <Education />
        <Contact available={available} />
      </main>
      <footer className="wrap flex flex-wrap justify-between items-center gap-5">
        <div>
          © {new Date().getFullYear()} {person.name}
          <br />
          {person.role.replace('&', '|')}
        </div>
        <Socials />
        <a href="#home" className="textlink">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  )
}
