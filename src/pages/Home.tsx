import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';
import { projects, moreProjects } from '../data/projects';
import { portrait } from '../data/images';
import '../styles/redesign.css';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'mohamedalkenanimohamed@gmail.com';
const GITHUB = 'https://github.com/alkeenani';
const LINKEDIN = 'https://www.linkedin.com/in/mohamed-alkenani/';

const Home: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('top');
  const progressRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next !== last) { last = next; setScrolled(next); }
    };
    const onProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    onScroll(); onProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onProgress, { passive: true });
    window.addEventListener('resize', onProgress);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onProgress);
      window.removeEventListener('resize', onProgress);
    };
  }, []);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
      hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Africa/Cairo',
    });
    // write straight to the DOM node: a 1s setState re-rendered the whole
    // page every second, a periodic scroll-jank spike
    const tick = () => { if (timeRef.current) timeRef.current.textContent = fmt.format(new Date()); };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [language]);

  useEffect(() => {
    const marquee = rootRef.current?.querySelector('.marquee');
    if (!marquee) return;
    const io = new IntersectionObserver(
      ([e]) => marquee.classList.toggle('is-offscreen', !e.isIntersecting),
      { rootMargin: '80px' },
    );
    io.observe(marquee);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ids = ['top', 'work', 'about', 'stack', 'contact'];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-38% 0px -55% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-line-inner',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.12, delay: 0.15 });
      gsap.fromTo('.hero-fade',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.09, delay: 0.55 });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 34 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%' } });
      });
      gsap.utils.toArray<HTMLElement>('.project-media img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.14, yPercent: -3 }, {
          scale: 1, yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: img.closest('.project'), start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });
      gsap.to('.hero-ghost', {
        yPercent: 32, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [language]);

  const ar = language === 'ar';

  return (
    <div ref={rootRef} className="site">
      <a className="skip-link" href="#work">{t.nav.work}</a>

      <div className="scroll-progress" aria-hidden="true"><div ref={progressRef} className="scroll-progress-fill" /></div>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <a className="wordmark" href="#top" aria-label="Mohamed Ebrahim">
          Mohamed&nbsp;Ebrahim<span className="peach-dot">.</span>
        </a>
        <nav className="site-nav" aria-label="Sections">
          {(['work', 'about', 'stack', 'contact'] as const).map((id, i) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
              <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>{t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button type="button" className="tool-btn" onClick={toggleLanguage} aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}>
            {ar ? 'EN' : 'عربي'}
          </button>
          <button type="button" className="tool-btn icon" onClick={toggleTheme} aria-label={theme === 'light' ? 'Dark theme' : 'Light theme'}>
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </header>

      <nav className="rail" aria-label={t.guide.youAreHere}>
        {(['work', 'about', 'stack', 'contact'] as const).map((id, i) => (
          <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
            <span className="rail-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="rail-label">{t.guide.steps[i]}</span>
          </a>
        ))}
      </nav>

      <section className="hero" id="top">
        <div className="hero-ghost" aria-hidden="true">MERN</div>
        <p className="hero-role hero-fade">{t.hero.role}</p>
        <h1 className="hero-title">
          <span className="hero-line"><span className="hero-line-inner">{t.hero.line1}</span></span>
          <span className="hero-line"><span className="hero-line-inner">{t.hero.line2a}<em>{t.hero.line2em}</em>{t.hero.line2b}</span></span>
          <span className="hero-line"><span className="hero-line-inner">{t.hero.line3a}<em>{t.hero.line3em}</em>{t.hero.line3b}</span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-sub hero-fade">{t.hero.sub}</p>
          <div className="hero-actions hero-fade">
            <a className="btn btn-solid" href="#work" data-magnetic>{t.hero.ctaWork}<ArrowDown size={16} /></a>
            <a className="btn btn-ghost" href="#contact" data-magnetic>{t.hero.ctaContact}<ArrowUpRight size={16} /></a>
          </div>
        </div>
        <ol className="journey hero-fade" aria-label={t.guide.start}>
          {(['work', 'about', 'stack', 'contact'] as const).map((id, i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className="journey-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{t.guide.steps[i]}</span>
                {i < 3 && <span className="journey-arrow" aria-hidden="true">→</span>}
              </a>
            </li>
          ))}
        </ol>
        <ul className="hero-meta hero-fade">
          {t.hero.meta.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-chunk" key={copy}>
              {t.marquee.map((item) => (
                <span className="marquee-item" key={item}>{item}<span className="marquee-dot">.</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main>
        <section className="section" id="work">
          <div className="section-head" data-reveal>
            <p className="section-label">{t.work.label}</p>
            <h2 className="section-title">{t.work.title} <em>{t.work.titleEm}</em></h2>
            <p className="section-sub">{t.guide.workIntro}</p>
          </div>

          <div className="projects">
            {projects.map((p, i) => (
              <article className={`project${i % 2 ? ' is-flipped' : ''}`} key={p.id} data-reveal>
                <a
                  className="project-media"
                  href={p.live ?? p.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={t.work.view}
                  aria-label={`${ar ? p.titleAr : p.title} — ${p.live ? t.work.live : t.work.source}`}
                >
                  <img src={p.image} alt={p.imageAlt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                  <span className="project-index">{p.index}</span>
                </a>
                <div className="project-body">
                  <p className="project-kind">{ar ? p.kindAr : p.kind}</p>
                  <h3 className="project-title">{ar ? p.titleAr : p.title}</h3>
                  <dl className="project-story">
                    <div><dt>{t.guide.need}</dt><dd>{ar ? p.needAr : p.need}</dd></div>
                    <div><dt>{t.guide.built}</dt><dd>{ar ? p.builtAr : p.built}</dd></div>
                    <div className="is-result"><dt>{t.guide.result}</dt><dd>{ar ? p.resultAr : p.result}</dd></div>
                  </dl>
                  <ul className="project-tags">
                    {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="project-links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">{t.work.live}<ArrowUpRight size={15} /></a>
                    )}
                    <a href={p.source} target="_blank" rel="noopener noreferrer">{t.work.source}<ArrowUpRight size={15} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="more" data-reveal>
            <div className="more-head">
              <h3>{t.work.moreTitle}</h3>
              <p>{t.work.moreNote}</p>
            </div>
            <ul className="more-list">
              {moreProjects.map((p) => (
                <li key={p.title}>
                  <a href={p.source} target="_blank" rel="noopener noreferrer">
                    <span className="more-name">{p.title}</span>
                    <span className="more-note">{ar ? p.noteAr : p.note}</span>
                    <span className="more-tags">{p.tags}</span>
                    <ArrowUpRight size={17} className="more-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a className="next-step" href="#about" data-reveal>{t.guide.nextAbout}<ArrowDown size={16} /></a>
        </section>

        <section className="section about" id="about">
          <div className="section-head" data-reveal>
            <p className="section-label">{t.about.label}</p>
            <h2 className="section-title">{t.about.title} <em>{t.about.titleEm}</em></h2>
            <p className="section-sub">{t.guide.aboutIntro}</p>
          </div>
          <div className="about-grid">
            <figure className="about-photo" data-reveal>
              <img src={portrait} alt="Mohamed Ebrahim" loading="lazy" decoding="async" />
              <figcaption>Mohamed Ebrahim<span className="peach-dot">.</span></figcaption>
            </figure>
            <div className="about-text" data-reveal>
              {t.about.paragraphs.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
              <dl className="facts">
                {t.about.facts.map(([k, v]) => (
                  <div className="fact" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <a className="next-step" href="#stack" data-reveal>{t.guide.nextStack}<ArrowDown size={16} /></a>
        </section>

        <section className="section stack" id="stack">
          <div className="section-head" data-reveal>
            <p className="section-label">{t.stack.label}</p>
            <h2 className="section-title">{t.stack.title} <em>{t.stack.titleEm}</em></h2>
            <p className="section-sub">{t.guide.stackIntro}</p>
          </div>
          <div className="stack-grid">
            <div data-reveal>
              <h3 className="stack-group">{t.stack.buildTitle}</h3>
              <ul className="stack-list">
                {t.stack.build.map(([name, note]) => (
                  <li key={name}><span className="stack-name">{name}</span><span className="stack-note">{note}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <a className="next-step" href="#contact" data-reveal>{t.guide.nextContact}<ArrowDown size={16} /></a>
        </section>

        <section className="section contact" id="contact">
          <div className="section-head" data-reveal>
            <p className="section-label">{t.contact.label}</p>
            <h2 className="section-title">{t.contact.title} <em>{t.contact.titleEm}</em></h2>
            <p className="section-sub">{t.contact.sub}</p>
          </div>
          <div className="contact-grid">
            <div className="contact-direct" data-reveal>
              <div className="direct-row">
                <span>{t.contact.emailLabel}</span>
                <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
              </div>
              <div className="direct-row">
                <span>{t.contact.availabilityLabel}</span>
                <p>{t.contact.availability}</p>
              </div>
              <div className="socials">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                <a href={`mailto:${EMAIL}`} aria-label="Email">@</a>
              </div>
            </div>
            <ContactForm t={t.contact} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="footer-name">Mohamed Ebrahim<span className="peach-dot">.</span></p>
        <p>{t.footer.localTime} <span dir="ltr" className="footer-time"><span ref={timeRef} /></span></p>
        <div className="footer-row">
          <p>{t.footer.rights}</p>
          <a href="#top" className="back-top">{t.footer.backTop}<ArrowUp size={15} /></a>
        </div>
      </footer>
    </div>
  );
};

const ContactForm: React.FC<{ t: import('../data/translations').Translations['contact'] }> = ({ t }) => {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = t.errors.name;
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = t.errors.email;
    if (!values.message.trim()) next.message = t.errors.message;
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = encodeURIComponent(`Project enquiry — ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const field = (key: 'name' | 'email' | 'message') => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value })),
    'aria-invalid': Boolean(errors[key]),
  });

  return (
    <form className="contact-form" onSubmit={submit} noValidate data-reveal>
      <div className="field">
        <label htmlFor="cf-name">{t.name}</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" placeholder={t.namePh} {...field('name')} />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="cf-email">{t.email}</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" placeholder={t.emailPh} {...field('email')} />
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="cf-message">{t.message}</label>
        <textarea id="cf-message" name="message" rows={5} placeholder={t.messagePh} {...field('message')} />
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn-solid" data-magnetic>{t.send}<ArrowUpRight size={16} /></button>
      <p className="form-hint">{t.hint}</p>
    </form>
  );
};

export default Home;
