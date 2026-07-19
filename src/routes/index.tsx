import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Leaf,
  Menu,
  Music2,
  Palette,
  Quote,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: SchoolHome,
})

const programs = [
  {
    icon: BookOpen,
    eyebrow: 'Discover',
    title: 'Curious classrooms',
    description:
      'Literacy, numeracy, and science come alive through stories, experiments, and thoughtful questions.',
    color: 'sun',
  },
  {
    icon: Palette,
    eyebrow: 'Create',
    title: 'Arts every week',
    description:
      'Painting, music, movement, and making help every child find their voice and share it with confidence.',
    color: 'coral',
  },
  {
    icon: Leaf,
    eyebrow: 'Grow',
    title: 'Learning outdoors',
    description:
      'Our garden classroom turns seasons, soil, and sustainability into memorable hands-on lessons.',
    color: 'green',
  },
]

const events = [
  { day: '24', month: 'AUG', title: 'Welcome picnic', time: '4:30–6:00 PM' },
  { day: '02', month: 'SEP', title: 'First day of school', time: 'Doors open 8:10 AM' },
  { day: '18', month: 'SEP', title: 'Family curriculum night', time: '5:30–7:00 PM' },
]

function SchoolHome() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Chevy Silverado Special Primary School home">
          <SchoolMark />
          <span className="brand-copy">
            <strong>Chevy Silverado</strong>
            <span>Special Primary School</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">Our school</a>
          <a href="#learning">Learning</a>
          <a href="#community">Community</a>
          <a href="#calendar">Calendar</a>
        </nav>

        <a className="button button-small header-cta" href="#admissions">
          Enroll now <ArrowRight size={16} strokeWidth={2.4} />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>Our school</a>
            <a href="#learning" onClick={() => setMenuOpen(false)}>Learning</a>
            <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
            <a href="#calendar" onClick={() => setMenuOpen(false)}>Calendar</a>
            <a href="#admissions" onClick={() => setMenuOpen(false)}>Enroll now</a>
          </nav>
        )}
      </header>

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <Sparkles size={15} /> Enrollment open for 2026–27
          </div>
          <h1>
            Big wonder.
            <span>Bright beginnings.</span>
          </h1>
          <p>
            A joyful, inclusive primary school where every child is known,
            challenged, and cheered on.
          </p>
          <div className="hero-actions">
            <a className="button" href="#admissions">
              Discover our school <ArrowRight size={18} />
            </a>
            <a className="text-link" href="#calendar">
              Plan a visit <ChevronRight size={18} />
            </a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true">
              <span>AM</span><span>JL</span><span>RK</span>
            </div>
            <p><strong>Small classes, big care.</strong><br />Meet the teachers who make it happen.</p>
          </div>
        </div>

        <div className="hero-art" aria-label="A colorful illustration of children learning at school">
          <div className="doodle doodle-star"><Star fill="currentColor" /></div>
          <div className="doodle doodle-music"><Music2 /></div>
          <div className="sunburst" />
          <div className="school-card">
            <div className="school-flag" />
            <div className="school-roof" />
            <div className="school-building">
              <span className="school-clock">9</span>
              <div className="school-windows"><i /><i /><i /><i /></div>
              <div className="school-door" />
            </div>
            <div className="tree tree-one"><i /><span /></div>
            <div className="tree tree-two"><i /><span /></div>
            <div className="child child-one"><i /><span /></div>
            <div className="child child-two"><i /><span /></div>
            <div className="ground-line" />
          </div>
          <div className="art-label label-top">Kind hearts</div>
          <div className="art-label label-bottom">Clever minds</div>
        </div>

        <div className="hero-ticker" aria-label="School values">
          <span>Be curious</span><i />
          <span>Show kindness</span><i />
          <span>Try bravely</span><i />
          <span>Grow together</span>
        </div>
      </section>

      <section className="welcome section-shell" id="about">
        <div className="welcome-intro">
          <span className="section-kicker">Welcome to our school</span>
          <h2>A place to belong.<br />A place to become.</h2>
        </div>
        <div className="welcome-copy">
          <p className="lead">
            Childhood should feel full of possibility. We pair strong foundations
            with room to imagine, explore, and grow into a thoughtful human.
          </p>
          <p>
            Our teachers build close partnerships with families and create calm,
            vibrant classrooms where children feel safe to ask questions, make
            mistakes, and celebrate progress.
          </p>
          <a className="text-link dark-link" href="#community">
            Meet our community <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="programs" id="learning">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <span className="section-kicker">How we learn</span>
              <h2>Built for busy minds.</h2>
            </div>
            <p>Purposeful learning, joyful days, and plenty of reasons to wonder “what if?”</p>
          </div>

          <div className="program-grid">
            {programs.map((program, index) => {
              const Icon = program.icon
              return (
                <article className={`program-card ${program.color}`} key={program.title}>
                  <div className="program-number">0{index + 1}</div>
                  <div className="program-icon"><Icon size={30} strokeWidth={1.8} /></div>
                  <span>{program.eyebrow}</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <a href="#admissions" aria-label={`Learn more about ${program.title}`}>
                    Learn more <ArrowRight size={17} />
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="community section-shell" id="community">
        <div className="community-art">
          <div className="photo-frame frame-one">
            <div className="paper-scene scene-garden">
              <Leaf /><span className="big-plant" /><span className="little-plant" />
            </div>
            <span>Garden club, Thursdays</span>
          </div>
          <div className="photo-frame frame-two">
            <div className="paper-scene scene-art">
              <Palette /><i /><i /><i />
            </div>
            <span>Making, mixing, creating</span>
          </div>
          <div className="tape tape-one" />
          <div className="tape tape-two" />
        </div>

        <div className="community-copy">
          <span className="section-kicker">Growing together</span>
          <h2>School feels better when everyone belongs.</h2>
          <p>
            Families are part of the rhythm here—from morning hellos to community
            garden days. Together, we make a school where different strengths,
            stories, and ways of learning are welcomed.
          </p>
          <ul>
            <li><Check size={17} /> Dedicated learning support</li>
            <li><Check size={17} /> Family workshops and open classrooms</li>
            <li><Check size={17} /> Clubs, sports, music, and after-school care</li>
          </ul>
          <a className="button button-outline" href="#admissions">See what makes us special</a>
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-mark"><Quote size={38} fill="currentColor" /></div>
        <blockquote>
          “My daughter comes home full of stories, questions, and confidence.
          She is learning how to think—and how to care.”
        </blockquote>
        <p>— Marisol Vega, Year 3 parent</p>
      </section>

      <section className="calendar section-shell" id="calendar">
        <div className="calendar-heading">
          <span className="section-kicker">Around the corner</span>
          <h2>What’s happening</h2>
          <p>Come say hello. Our school calendar is full of ways to connect, celebrate, and learn together.</p>
          <a className="text-link dark-link" href="#admissions">View full calendar <ArrowRight size={18} /></a>
        </div>

        <div className="event-list">
          {events.map((event) => (
            <article className="event" key={event.title}>
              <time><strong>{event.day}</strong><span>{event.month}</span></time>
              <div>
                <h3>{event.title}</h3>
                <p><Clock3 size={15} /> {event.time}</p>
              </div>
              <button type="button" aria-label={`View ${event.title}`}><ArrowRight /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="admissions section-shell" id="admissions">
        <div className="admissions-copy">
          <span className="section-kicker light-kicker">Admissions</span>
          <h2>Your child’s next big adventure starts here.</h2>
          <p>Applications for the 2026–27 school year are open. Come tour our classrooms, meet our team, and imagine your child here.</p>
          <div className="admissions-actions">
            <a className="button button-light" href="mailto:admissions@silveradoschool.org">Start an application <ArrowRight size={18} /></a>
            <a className="text-link light-link" href="tel:+15550142860">Call (555) 014-2860</a>
          </div>
        </div>
        <div className="admissions-card">
          <HeartHandshake size={34} />
          <h3>Come meet us</h3>
          <p>Book a friendly, no-pressure campus tour with our admissions team.</p>
          <a href="mailto:admissions@silveradoschool.org?subject=Campus%20tour%20request">Request a tour <CalendarDays size={17} /></a>
        </div>
      </section>

      <footer>
        <div className="footer-main section-shell">
          <div className="footer-brand">
            <SchoolMark />
            <div><strong>Chevy Silverado</strong><span>Special Primary School</span></div>
            <p>Big wonder. Bright beginnings.</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">Our school</a><a href="#learning">Learning</a><a href="#community">Community</a><a href="#calendar">Calendar</a>
          </div>
          <div className="footer-column">
            <h3>Visit</h3>
            <p>1250 Silverado Lane<br />Mesa Springs, AZ 85201</p>
            <a href="tel:+15550142860">(555) 014-2860</a>
          </div>
          <div className="footer-column">
            <h3>School hours</h3>
            <p>Monday–Friday<br />8:10 AM–3:15 PM</p>
            <p className="footer-chip"><Users size={15} /> Office opens at 7:45</p>
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© 2026 Chevy Silverado Special Primary School</span>
          <span>Made with care for curious minds.</span>
        </div>
      </footer>
    </main>
  )
}

function SchoolMark() {
  return (
    <svg className="school-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M7 20.5 24 8l17 12.5v20H7v-20Z" fill="currentColor" />
      <path d="M13 22.5h22V41H13z" fill="#F7EED9" />
      <path d="M20 27h8v14h-8z" fill="currentColor" />
      <path d="M11 8.5h11v5H11z" fill="#F3B83F" transform="rotate(-12 11 8.5)" />
      <circle cx="24" cy="19" r="3.2" fill="#F3B83F" />
    </svg>
  )
}
