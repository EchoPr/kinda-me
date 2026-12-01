import React, { useEffect, useState } from 'react';
import { asset, emailLink, profileLinks, projectHref, projects, readRoute } from './site-content.js';

const menu = [
  { section: 'about', label: 'about me', href: '#about' },
  { section: 'work', label: 'selected work', href: projectHref(projects[0]) },
  { section: 'contact', label: 'contact', href: '#contact' },
];

function Arrow({ name, width }) {
  return <img src={asset(name + '-arrow.svg')} alt="" width={width} height={width} />;
}

function Navigation({ section }) {
  const isHome = section === 'home';
  const workLabel = isHome || section === 'about' ? 'selected work' : 'selected works';
  const activeIndex = menu.findIndex((item) => item.section === section);

  return (
    <aside className="sidebar">
      <a className="site-name" href="#" aria-current={isHome ? 'page' : undefined}>
        Arkady Pronin
      </a>
      <nav className="navigation" aria-label="Main navigation" style={{ '--active-row': Math.max(0, activeIndex) }}>
        <span className="nav-marker" aria-hidden="true" data-visible={!isHome}>
          <span key={section} className="nav-marker-fill" />
        </span>
        {menu.map(({ section: target, label, href }) => (
          <a
            key={target}
            href={href}
            aria-current={section === target ? 'page' : undefined}
          >
            {target === 'work' ? workLabel : label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function ProfileLinks() {
  return (
    <ul className="profile-links" aria-label="Profile links">
      {profileLinks.map(({ label, href }) => {
        const opensNewTab = href && !href.startsWith('mailto:');
        return (
          <li key={label}>
            <a
              href={href || undefined}
              target={opensNewTab ? '_blank' : undefined}
              rel={opensNewTab ? 'noopener' : undefined}
              aria-disabled={href ? undefined : true}
            >
              <span>{label}</span>
              <Arrow name="link" width={32} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Home() {
  return (
    <main className="section home">
      <div className="portrait-reveal">
        <a className="portrait-prompt" href="#about">
          <span className="button-face">
            look at this
            <Arrow name="home" width={18} />
          </span>
        </a>
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="section about">
      <div className="about-layout">
        <img
          className="about-photo"
          src={asset('portrait.png')}
          alt="Portrait of Arkady Pronin"
          width={640}
          height={640}
        />
        <div className="about-copy">
          <h1>Software Engineer</h1>
          <p className="about-intro">buildin’ experiences,<br />not just software</p>
          <dl className="background">
            <div>
              <dt>Education</dt>
              <dd>MIPT</dd>
            </div>
            <div>
              <dt>Previously</dt>
              <dd>Yandex</dd>
            </div>
          </dl>
        </div>
      </div>
      <ProfileLinks />
    </main>
  );
}

function ProjectSlide({ project, index, offset, moving }) {
  const projectUrl = 'https://' + project.title;
  return (
    <article
      className="project-slide"
      data-project={project.id}
      data-moving={moving}
      inert={offset !== 0}
      aria-hidden={offset !== 0}
      style={{ '--slide-offset': offset }}
    >
      <header className="work-header">
        <span className="slide-copy">{String(index + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}</span>
        <span className="slide-copy">{project.category}</span>
      </header>
      <a className="work-preview" href={projectUrl} target="_blank" rel="noopener" aria-label={'Visit ' + project.title}>
        <img src={asset(project.image)} alt={project.imageAlt} />
      </a>
      <div className="work-title-row">
        <h1 className="slide-copy">
          <a className="work-title" href={projectUrl} target="_blank" rel="noopener">
            <span>{project.title}</span>
            <Arrow name="project-link" width={43} />
          </a>
        </h1>
      </div>
      <p className="work-description slide-copy">{project.description}</p>
    </article>
  );
}

function Work({ index, previousIndex }) {
  const slides = projects.map((project, slideIndex) => {
    const distance = (slideIndex - index + projects.length) % projects.length;
    return {
      project,
      index: slideIndex,
      offset: distance > projects.length / 2 ? distance - projects.length : distance,
      moving: slideIndex === index || slideIndex === previousIndex,
    };
  });
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="section work" aria-label="Selected works">
      {slides.map((slide) => <ProjectSlide key={slide.project.id} {...slide} />)}
      <dl className="work-details">
        {['role', 'technologies'].map((field) => (
          <div key={field}>
            <dt>{field.toUpperCase()}</dt>
            <dd>
              {slides.map(({ project, offset, moving }) => (
                <span
                  key={project.id}
                  className="slide-copy"
                  data-moving={moving}
                  aria-hidden={offset !== 0}
                  style={{ '--slide-offset': offset }}
                >
                  {project[field]}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <nav className="work-controls" aria-label="Project navigation">
        <a href={projectHref(previous)} aria-label="Previous project">
          <Arrow name="prev" width={30} />
        </a>
        <a href={projectHref(next)} aria-label="Next project">
          <Arrow name="next" width={30} />
        </a>
      </nav>
      <span className="project-announcement" role="status">{projects[index].title}</span>
    </main>
  );
}

function Contact() {
  return (
    <main className="section contact">
      <h1>Okay, let’s talk...</h1>
      <p className="contact-intro">ideas, opportunities, <span>ambitious</span> projects</p>
      <a className="email-cta" href={emailLink} aria-disabled={emailLink ? undefined : true}>
        <span className="button-face">
          send me an email
          <Arrow name="contact" width={18} />
        </span>
      </a>
      <p className="contact-or">or</p>
      <ProfileLinks />
    </main>
  );
}

export function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    function navigate() {
      const next = readRoute();
      setRoute((previous) => ({
        ...next,
        previousSection: previous.section,
        previousIndex: previous.section === 'work' ? previous.index : undefined,
      }));
    }

    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.section]);

  return (
    <div className="site" data-section={route.section} data-from={route.previousSection}>
      <Navigation section={route.section} />
      {route.section === 'home' && <Home />}
      {route.section === 'about' && <About />}
      {route.section === 'work' && <Work index={route.index} previousIndex={route.previousIndex} />}
      {route.section === 'contact' && <Contact />}
    </div>
  );
}
