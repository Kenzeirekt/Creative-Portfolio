import { ReactNode, useEffect, useRef } from "react";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import type { Project } from "../config/site";

/** Resolve a config value: full URL/mailto -> as is; file name -> public/assets/<file>; "" -> null */
export const resolve = (v: string): string | null => {
  if (!v) return null;
  if (/^(https?:|mailto:|tel:|#)/i.test(v)) return v;
  return `${import.meta.env.BASE_URL}assets/${encodeURI(v)}`;
};

/** Text that dims when it is still a placeholder. */
export const T = ({ children, as: C = "span" }: { children: string; as?: "span" | "p" | "li" }) => (
  <C className={children.startsWith("[Placeholder") ? "ph" : undefined}>{children}</C>
);

export const Section = ({ id, title, n, children }: { id: string; title: string; n: string; children: ReactNode }) => (
  <section id={id} className="section" aria-labelledby={`${id}-h`}>
    <h2 id={`${id}-h`} className="section-title"><span>{n}</span>{title}</h2>
    {children}
  </section>
);

/** Link-or-placeholder: never renders a dead button. */
export const SmartLink = ({ target, children, className = "btn", note }: { target: string; children: ReactNode; className?: string; note?: string }) => {
  const href = resolve(target);
  if (!href) return <span className={`${className} unset`} title={note ?? "Not set — edit src/config/site.ts"}>{children} <small>(not set)</small></span>;
  const ext = /^https?:/i.test(href);
  return <a className={className} href={href} {...(ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}>{children}</a>;
};

/** Thumbnail: real image if a file name is given, otherwise a generated, clearly-marked placeholder. */
export const Thumb = ({ file, label, tall = false }: { file: string; label: string; tall?: boolean }) => {
  const src = resolve(file);
  if (src) return <img className={`thumb${tall ? " tall" : ""}`} src={src} alt={label} loading="lazy" decoding="async" />;
  return (
    <div className={`thumb placeholder${tall ? " tall" : ""}`} role="img" aria-label={`Placeholder image: ${label}`}>
      <ImageIcon size={22} aria-hidden />
      <span>Thumbnail placeholder</span>
      <small>public/assets/your-image.png</small>
    </div>
  );
};

export const ProjectCard = ({ p, onOpen }: { p: Project; onOpen: (slug: string) => void }) => (
  <article className={`card${p.slot ? " slot" : ""}`}>
    <Thumb file={p.thumbnail} label={p.title} />
    <div className="card-body">
      <div className="meta"><T>{p.category}</T><i /> <T>{p.status}</T></div>
      <h3><button className="card-link" onClick={() => onOpen(p.slug)}><T>{p.title}</T></button></h3>
      <T as="p">{p.summary}</T>
      <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <button className="more" onClick={() => onOpen(p.slug)}>Case study <ArrowUpRight size={15} aria-hidden /></button>
    </div>
  </article>
);

export const CaseStudy = ({ p, onClose }: { p: Project | null; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);
  return (
    <dialog ref={ref} className="dialog" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={p?.title ?? "Case study"}>
      {p && (
        <div className="dialog-inner">
          <button className="x" onClick={onClose} aria-label="Close case study">Close ✕</button>
          <div className="meta"><T>{p.category}</T><i /> <T>{p.status}</T></div>
          <h2><T>{p.title}</T></h2>
          <T as="p">{p.summary}</T>
          <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          {p.note && <p className="callout">{p.note}</p>}
          <div className="gallery">{p.gallery.map((g, i) => <Thumb key={i} file={g} label={`${p.title} screenshot ${i + 1}`} tall />)}</div>
          {p.sections.map((s) => (<div key={s.heading}><h3>{s.heading}</h3><T as="p">{s.body}</T></div>))}
          <h3>My contributions</h3><ul className="list">{p.contributions.map((c) => <T as="li" key={c}>{c}</T>)}</ul>
          <h3>Results</h3><ul className="list">{p.results.map((c) => <T as="li" key={c}>{c}</T>)}</ul>
          <div className="row">{p.links.map((l) => <SmartLink key={l.label} target={l.target}>{l.label}</SmartLink>)}</div>
        </div>
      )}
    </dialog>
  );
};

/** Small abstract data-flow diagram. Decorative; animation disabled by reduced-motion CSS. */
export const NodeVisual = () => (
  <svg className="visual" viewBox="0 0 320 200" role="img" aria-label="Abstract data-flow diagram">
    <g stroke="var(--border)" fill="none" strokeWidth="1.2">
      <path d="M40 100 C90 100 90 50 140 50" /><path d="M40 100 C90 100 90 150 140 150" />
      <path d="M140 50 C190 50 190 100 240 100" /><path d="M140 150 C190 150 190 100 240 100" />
      <path d="M140 50 L140 150" strokeDasharray="3 5" />
    </g>
    <g className="flow" stroke="var(--accent-soft)" fill="none" strokeWidth="1.6" strokeDasharray="4 12">
      <path d="M40 100 C90 100 90 50 140 50" /><path d="M140 50 C190 50 190 100 240 100" /><path d="M140 150 C190 150 190 100 240 100" />
    </g>
    {[[40, 100, "in"], [140, 50, "ƒ"], [140, 150, "ƒ"], [240, 100, "out"]].map(([x, y, t]) => (
      <g key={`${x}${y}`}>
        <circle cx={x as number} cy={y as number} r="17" fill="var(--bg-3)" stroke="var(--accent)" strokeWidth="1.3" />
        <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize="11" fill="var(--text-2)" fontFamily="var(--mono)">{t}</text>
      </g>
    ))}
  </svg>
);
