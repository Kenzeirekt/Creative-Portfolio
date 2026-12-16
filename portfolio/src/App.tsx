import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Palette, Instagram, Menu, X, FileText } from "lucide-react";
import { site } from "./config/site";
import { CaseStudy, NodeVisual, ProjectCard, Section, SmartLink, T, Thumb } from "./components/ui";

const NAV = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
  ["research", "Research"], ["experience", "Experience"], ["exploring", "Exploring"], ["contact", "Contact"],
] as const;

export default function App() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [openProject, setOpenProject] = useState<string | null>(null);
  const project = site.projects.find((p) => p.slug === openProject) ?? null;
  const L = site.links;

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const socials = (
    <div className="socials">
      {[[L.github, Github, "GitHub"], [L.linkedin, Linkedin, "LinkedIn"], [L.email, Mail, "Email"], [L.creative, Palette, "Creative portfolio"], [L.instagram, Instagram, "Instagram"]].map(([t, I, label]) => {
        const Icon = I as typeof Github;
        return <SmartLink key={label as string} target={t as string} className="icon" note={`${label} not set`}><Icon size={18} aria-label={label as string} /></SmartLink>;
      })}
    </div>
  );

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <a href="#home" className="brand">{site.handle}</a>
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className="layout">
        <aside className={`side${open ? " open" : ""}`}>
          <div>
            <a href="#home" className="brand big">{site.handle}</a>
            <p className="tag">Computer Science · AI/ML · Software · Data</p>
            <nav id="nav" aria-label="Primary">
              <ul>{NAV.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}><span />{label}</a></li>
              ))}</ul>
            </nav>
          </div>
          {socials}
        </aside>

        <main id="main">
          <section id="home" className="hero">
            <div>
              {site.status.show && <p className="status"><i /> {site.status.text}</p>}
              <p className="eyebrow">{site.hero.eyebrow}</p>
              <h1>{site.hero.headline}</h1>
              <p className="lead">{site.hero.sub}</p>
              <div className="row">
                <a className="btn primary" href="#projects">Explore Projects</a>
                <SmartLink target={L.github}>GitHub</SmartLink>
                <a className="btn" href="#contact">Contact</a>
              </div>
            </div>
            <NodeVisual />
          </section>

          <Section id="about" title="About" n="01">
            <div className="about">
              <div>{site.about.paragraphs.map((t, i) => <T as="p" key={i}>{t}</T>)}</div>
              <div>
                <Thumb file={site.about.photo} label="Profile" />
                <dl className="facts">{site.about.facts.map((f) => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}</dl>
              </div>
            </div>
          </Section>

          <Section id="skills" title="Technical Skills" n="02">
            <p className="muted">Levels are honest indicators: <b>Working</b> = used in projects, <b>Familiar</b> = comfortable but less practised, <b>Learning</b> = in progress.</p>
            <div className="skills">{site.skills.map((g) => (
              <div key={g.group} className="skill-group"><h3>{g.group}</h3>
                <ul>{g.items.map(([n, lvl]) => <li key={n}>{n}<em className={lvl.toLowerCase()}>{lvl}</em></li>)}</ul>
              </div>
            ))}</div>
          </Section>

          <Section id="projects" title="Featured Projects" n="03">
            <div className="grid">{site.projects.map((p) => <ProjectCard key={p.slug} p={p} onOpen={setOpenProject} />)}</div>
          </Section>

          <Section id="research" title="Research & Academic Work" n="04">
            <T as="p">{site.research.intro}</T>
            <ul className="stack">{site.research.items.map((r) => (
              <li key={r.title}><div className="meta">{r.tag}</div><h3>{r.title}</h3><T as="p">{r.text}</T>
                {r.project && <button className="more" onClick={() => setOpenProject(r.project)}>Read case study →</button>}
              </li>
            ))}</ul>
          </Section>

          <Section id="experience" title="Experience & Independent Development" n="05">
            <ol className="timeline">{site.experience.map((e) => (
              <li key={e.title}><span className="pill">{e.type}</span><h3>{e.title}</h3><T as="p">{e.text}</T></li>
            ))}</ol>
          </Section>

          <Section id="exploring" title="Currently Exploring" n="06">
            <ul className="chips big">{site.exploring.map((x) => <li key={x}>{x}</li>)}</ul>
          </Section>

          <Section id="contact" title="Contact" n="07">
            <T as="p">{site.contact.intro}</T>
            <div className="row">
              <SmartLink target={L.email} className="btn primary"><Mail size={16} /> Email</SmartLink>
              <SmartLink target={L.linkedin}><Linkedin size={16} /> LinkedIn</SmartLink>
              <SmartLink target={L.github}><Github size={16} /> GitHub</SmartLink>
              <SmartLink target={L.creative}><Palette size={16} /> Creative portfolio</SmartLink>
              <SmartLink target={L.resume}><FileText size={16} /> Résumé</SmartLink>
            </div>
          </Section>

          <footer className="footer">
            <p>© {new Date().getFullYear()} {site.handle}. Designed and built from scratch with React + TypeScript.</p>
          </footer>
        </main>
      </div>
      <CaseStudy p={project} onClose={() => setOpenProject(null)} />
    </>
  );
}
