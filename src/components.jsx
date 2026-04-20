/* Components — shared between main site and blog. */
const { useState, useEffect, useMemo } = React;

const H = ({ html, as = "span", ...rest }) =>
  React.createElement(as, { ...rest, dangerouslySetInnerHTML: { __html: html } });

/* -------- Nav -------- */
function Nav({ c, onCTA, activePage }) {
  const isBlog = activePage === "blog";
  const links = [
    { key: "work", id: "work", label: c.nav.work, href: isBlog ? "index.html#work" : null },
    { key: "services", id: "services", label: c.nav.services, href: isBlog ? "index.html#services" : null },
    { key: "blog", id: null, label: c.nav.blog, href: "Blog.html" },
    { key: "about", id: "about", label: c.nav.about, href: isBlog ? "index.html#about" : null },
  ];
  const scroll = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  };
  return (
    <nav className="nav">
      <div className="shell nav__inner">
        <a className="brand" href="index.html">
          <span className="mk">gz</span>
          <span>gaizka<span className="brand__slash">/</span>dev</span>
        </a>
        <div className="nav__links">
          {links.map((l) => {
            const active = activePage === l.key;
            if (l.href) {
              return <a key={l.key} href={l.href} className={active ? "is-active" : ""}>{l.label}</a>;
            }
            return <a key={l.key} onClick={() => scroll(l.id)} className={active ? "is-active" : ""}>{l.label}</a>;
          })}
        </div>
        <div className="nav__right">
          <button className="btn btn--cta btn--solid" onClick={onCTA}>{c.nav.cta} →</button>
        </div>
      </div>
    </nav>
  );
}

/* -------- Hero -------- */
function Hero({ c, heroVariant, onCTA, onSecondary }) {
  const title = c.hero.titles[heroVariant % c.hero.titles.length];
  return (
    <section className="hero" id="top">
      <div className="hero__grid"></div>
      <div className="hero__scan"></div>
      <div className="shell" style={{ position: "relative" }}>
        <div className="hero__tag">
          <span className="dot"></span>
          <span>{c.hero.status}</span>
          <span className="sep">·</span>
          <span>{c.hero.coords}</span>
        </div>
        <H html={title.html} as="h1" className="hero__title" />
        <p className="hero__sub">{c.hero.sub}</p>
        <div className="hero__ctas">
          <button className="btn btn--cta btn--solid btn--lg" onClick={onCTA}>{c.hero.cta} →</button>
          <a className="btn btn--cta-secondary btn--outline btn--lg" href="Blog.html" style={{display: "inline-flex"}}>{c.hero.ctaSecondary}</a>
        </div>
        <div className="hero__meta">
          {c.hero.meta.map((m, i) => (
            <div key={i}>
              <b>{m.k}</b>
              <span className={m.accent ? "n" : ""}>{m.v}</span>
            </div>
          ))}
        </div>
        <div className="hero__strip">
          <b>{c.hero.strip}</b>
          {c.hero.logos.map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>
    </section>
  );
}

/* -------- Status panel -------- */
function Status({ c }) {
  return (
    <section className="section" id="status">
      <div className="shell">
        <div className="section__head">
          <div>
            <div className="section__label"><H html={c.status.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.status.title} as="h2" className="section__title" />
          </div>
          <H html={c.status.aside} className="section__aside" />
        </div>
        <div className="status">
          {c.status.cells.map((cell, i) => (
            <div className="status__cell" key={i}>
              <div className="status__k">
                <span className={"dot " + (cell.dot === "amber" ? "dot--amber" : "")}></span>
                {cell.k}
              </div>
              <H html={cell.v} className="status__v" />
              <div className="status__sub">{cell.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Work / cases -------- */
function Work({ c }) {
  return (
    <section className="section" id="work">
      <div className="shell">
        <div className="section__head">
          <div>
            <div className="section__label"><H html={c.work.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.work.title} as="h2" className="section__title" />
          </div>
          <H html={c.work.aside} className="section__aside" />
        </div>
        <div className="work">
          {c.work.cases.map((cs) => (
            <div className="case" key={cs.idx}>
              <div className="case__idx">
                <span className="n">{cs.idx}</span>
                CASE STUDY
              </div>
              <div className="case__body">
                <span className="case__role">{cs.role}</span>
                <H html={cs.title} as="h3" />
                <p className="case__desc">{cs.desc}</p>
                <div className="case__stack">
                  {cs.chips.map((ch, i) => <span className="case__chip" key={i}>{ch}</span>)}
                </div>
              </div>
              <div className="case__metrics">
                {cs.metrics.map((m, i) => (
                  <div className="case__metric" key={i}>
                    <span className="n">{m.n}</span>
                    <span className="lbl">{m.lbl}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Services -------- */
function Services({ c, onCTA }) {
  return (
    <section className="section" id="services">
      <div className="shell">
        <div className="section__head">
          <div>
            <div className="section__label"><H html={c.services.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.services.title} as="h2" className="section__title" />
          </div>
          <H html={c.services.aside} className="section__aside" />
        </div>
        <div className="services">
          {c.services.items.map((s) => (
            <div className="svc" key={s.n}>
              <span className="svc__tick tl"></span>
              <span className="svc__tick tr"></span>
              <span className="svc__tick bl"></span>
              <span className="svc__tick br"></span>
              <div className="svc__k">
                <span>/ {s.n} · {s.tag}</span>
                <span className="n">●</span>
              </div>
              <H html={s.ttl} as="h3" className="svc__ttl" />
              <p className="svc__desc">{s.desc}</p>
              <ul className="svc__list">
                {s.list.map((li, i) => <li key={i}>{li}</li>)}
              </ul>
              <div className="svc__foot">
                <span className="svc__from">
                  <span className="svc__from-price"><b>{s.fromPrice}</b></span>
                  <span className="svc__from-quote">{s.fromQuote}</span>
                </span>
                <a className="svc__cta" onClick={onCTA}>{s.cta} →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Testimonials -------- */
function Quotes({ c }) {
  return (
    <section className="section section--alt" id="quotes">
      <div className="shell">
        <div className="section__head">
          <div>
            <div className="section__label"><H html={c.quotes.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.quotes.title} as="h2" className="section__title" />
          </div>
          <H html={c.quotes.aside} className="section__aside" />
        </div>
        <div className="quotes">
          {c.quotes.items.map((q, i) => (
            <div className="quote" key={i}>
              <div className="quote__mark">“</div>
              <H html={q.body} as="p" className="quote__body" />
              <div className="quote__who">
                <div className="quote__avatar">{q.initials}</div>
                <div>
                  <div className="quote__name">{q.name}</div>
                  <div className="quote__role">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Writing preview (main page) -------- */
function Writing({ c }) {
  return (
    <section className="section" id="writing">
      <div className="shell">
        <div className="section__head">
          <div>
            <div className="section__label"><H html={c.writing.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.writing.title} as="h2" className="section__title" />
          </div>
          <div className="section__aside">
            <H html={c.writing.aside} />
            <div style={{marginTop: 12}}>
              <a href="Blog.html" className="writing__all">Read all posts →</a>
            </div>
          </div>
        </div>
        <div className="writing">
          {c.writing.posts.map((p) => (
            <a className="post-row" key={p.n} href="Blog.html">
              <div className="post-row__num">{p.n}</div>
              <H html={p.t} className="post-row__ttl" />
              <div className="post-row__tags">{p.tags}</div>
              <div className="post-row__date">{p.d}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Lead section -------- */
function LeadForm({ c }) {
  const [sel, setSel] = useState(new Set([c.form.scopeOpts[0]]));
  const [sent, setSent] = useState(false);
  const toggle = (o) => {
    const next = new Set(sel);
    next.has(o) ? next.delete(o) : next.add(o);
    setSel(next);
  };
  const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3500); };
  return (
    <form className="lead__card" onSubmit={submit}>
      <div className="lead__card__hd">
        <span><span className="n">/ A</span> · PROJECT BRIEF</span>
        <span>ENCRYPTED · 256</span>
      </div>
      <div className="form__row">
        <div className="form__field">
          <label className="form__label">{c.form.name} <span className="req">*</span></label>
          <input className="form__input" placeholder="Ada Lovelace" required />
        </div>
        <div className="form__field">
          <label className="form__label">{c.form.company}</label>
          <input className="form__input" placeholder="Acme Corp" />
        </div>
      </div>
      <div className="form__row">
        <div className="form__field">
          <label className="form__label">{c.form.email} <span className="req">*</span></label>
          <input className="form__input" type="email" placeholder="you@company.com" required />
        </div>
        <div className="form__field">
          <label className="form__label">{c.form.budget}</label>
          <select className="form__select">
            <option>—</option><option>&lt; $10K</option><option>$10–25K</option><option>$25–75K</option><option>&gt; $75K</option>
          </select>
        </div>
      </div>
      <div className="form__field" style={{marginBottom: 14}}>
        <label className="form__label">{c.form.scope}</label>
        <div className="form__chips">
          {c.form.scopeOpts.map((o) => (
            <button type="button" key={o}
              className={"form__chip " + (sel.has(o) ? "is-active" : "")}
              onClick={() => toggle(o)}>{o}</button>
          ))}
        </div>
      </div>
      <div className="form__field form__field--full">
        <label className="form__label">{c.form.msg} <span className="req">*</span></label>
        <textarea className="form__textarea" placeholder={c.form.msgPh} required></textarea>
      </div>
      <button className="btn btn--cta btn--solid form__submit" type="submit">
        {sent ? "SENT ✓  · I'LL REPLY SHORTLY" : c.form.submit}
      </button>
      <div className="form__foot">
        <span><span className="dot"></span>{c.form.reply}</span>
        <span>GZ · 2026</span>
      </div>
    </form>
  );
}

function LeadCalendar({ c }) {
  const days = useMemo(() => {
    const dows = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
    const out = [];
    const now = new Date(2026, 3, 20);
    for (let i = 0; i < 8; i++) {
      const d = new Date(now); d.setDate(now.getDate() + i);
      out.push({ dow: dows[d.getDay()], num: d.getDate(), wk: d.getDay() === 0 || d.getDay() === 6 });
    }
    return out;
  }, []);
  const [day, setDay] = useState(1);
  const slots = ["09:30","10:00","10:30","11:00","14:00","14:30","15:30","16:00"];
  const taken = new Set(["10:00","14:30"]);
  const [slot, setSlot] = useState(null);

  return (
    <div className="lead__card">
      <div className="lead__card__hd">
        <span><span className="n">/ B</span> · BOOK INTRO — 30 MIN</span>
        <span>CALENDLY</span>
      </div>
      <div className="cal">
        <div className="cal__slot-grid">
          {days.map((d, i) => (
            <div key={i}
              className={"cal__day " + (i === day ? "is-active " : "") + (d.wk ? "is-disabled" : "")}
              onClick={() => !d.wk && setDay(i)}>
              <div className="cal__dow">{d.dow}</div>
              <div className="cal__dnum">{d.num.toString().padStart(2,"0")}</div>
            </div>
          ))}
        </div>
        <div className="cal__slots">
          {slots.map((s) => (
            <div key={s}
              className={"cal__slot " + (taken.has(s) ? "is-taken " : "") + (slot === s ? "is-selected" : "")}
              onClick={() => !taken.has(s) && setSlot(s)}>
              {s}
            </div>
          ))}
        </div>
        <div className="cal__tz">
          <span>{c.cal.tz}</span>
          <span className="n">{c.cal.powered}</span>
        </div>
        <a className="btn btn--cta btn--solid form__submit"
           href="https://calendly.com/gaizkajimenez"
           target="_blank" rel="noreferrer"
           style={{justifyContent: "center"}}>
          {slot ? `${c.cal.book.replace('→', '')} ${slot} →` : c.cal.book}
        </a>
      </div>
    </div>
  );
}

function Lead({ c, leadMode }) {
  return (
    <section className="lead" id="contact">
      <div className="lead__grid"></div>
      <div className="shell">
        <div className="lead__inner">
          <div>
            <div className="section__label"><H html={c.leadData.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>')} /></div>
            <H html={c.leadData.title} as="h2" className="lead__ttl" />
            <p className="lead__sub">{c.leadData.sub}</p>
            <ul className="lead__bullets">
              {c.leadData.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
          <div>
            {leadMode === "both" && (
              <>
                <LeadForm c={c.leadData} />
                <div style={{height: 20}}></div>
                <LeadCalendar c={c.leadData} />
              </>
            )}
            {leadMode === "form" && <LeadForm c={c.leadData} />}
            {leadMode === "cal" && <LeadCalendar c={c.leadData} />}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------- Footer -------- */
function Footer({ c }) {
  const workHrefs = ["#contact", "#contact", "#services", "#services"];
  const followLinks = [
    { label: "GitHub", href: "https://github.com/r3tr0eth" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gaizkajimenez/" },
    { label: "RSS", href: "#" },
  ];
  const navHrefs = {
    "Work": "index.html#work",
    "Services": "index.html#services",
    "Blog": "Blog.html",
    "About": "index.html#about",
    "Contact": "index.html#contact",
  };
  return (
    <footer className="section" id="about" style={{borderBottom: 0, paddingBottom: 0}}>
      <div className="shell foot">
        <div className="foot__top">
          <div>
            <div className="foot__brand">gaizka<em>/</em>dev</div>
            <div className="foot__tag">{c.footer.tag}</div>
            <div style={{fontFamily:"var(--font-mono)", fontSize:11, color:"var(--fg-muted)", letterSpacing:".1em", textTransform:"uppercase"}}>
              jimenezgaizka13@pm.me
            </div>
          </div>
          <div className="foot__col">
            <h4>{c.footer.nav}</h4>
            {c.footer.navItems.map((x,i)=> <a key={i} href={navHrefs[x] || "#"}>{x}</a>)}
          </div>
          <div className="foot__col">
            <h4>{c.footer.work}</h4>
            {c.footer.workItems.map((x,i)=> <a key={i} href={workHrefs[i] || "#contact"}>{x}</a>)}
          </div>
          <div className="foot__col">
            <h4>{c.footer.follow}</h4>
            {followLinks.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l.label}</a>
            ))}
          </div>
        </div>
        <div className="foot__bot">
          <div><b>gz/</b> · {c.footer.bot}</div>
          <div className="coord">● <span className="n">{c.footer.coord}</span></div>
        </div>
      </div>
    </footer>
  );
}

/* -------- Tweaks panel -------- */
function Tweaks({ open, setOpen, state, setState }) {
  const groups = [
    { k: "leadMode",  lbl: "Lead capture",    opts: [["form","Form"],["cal","Calendar"],["both","Both"]] },
    { k: "density",   lbl: "Density",         opts: [["dense","Dense"],["normal","Normal"],["spacious","Spacious"]] },
    { k: "pricing",   lbl: "Pricing display", opts: [["off","Quote"],["on","Show"]] },
    { k: "cta",       lbl: "CTA style",       opts: [["solid","Solid"],["outline","Outline"],["both","Both"]] },
    { k: "heroVariant", lbl: "Hero copy",     opts: [[0,"V1"],[1,"V2"],[2,"V3"],[3,"V4"]] },
  ];
  return (
    <div className={"tweaks" + (open ? " is-open" : "")}>
      <div className="tweaks__hd">
        <span><span className="n">●</span> TWEAKS</span>
        <button className="tweaks__close" onClick={() => setOpen(false)}>×</button>
      </div>
      <div className="tweaks__body">
        {groups.map((g) => (
          <div className="tweak" key={g.k}>
            <span className="tweak__lbl">{g.lbl}</span>
            <div className="tweak__opts">
              {g.opts.map(([v, label]) => (
                <button key={String(v)}
                  className={state[g.k] === v ? "is-active" : ""}
                  onClick={() => setState({ ...state, [g.k]: v })}>{label}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------- Blog page components -------- */
function BlogHero({ c }) {
  return (
    <section className="blog-hero">
      <div className="hero__grid"></div>
      <div className="hero__scan"></div>
      <div className="shell" style={{ position: "relative" }}>
        <div className="blog-hero__label">
          <span className="n">{c.blog.heroLabel}</span>
        </div>
        <H html={c.blog.heroTitle} as="h1" className="blog-hero__title" />
        <p className="blog-hero__sub">{c.blog.heroSub}</p>
        <div className="blog-hero__stats">
          {c.blog.heroStats.map((s, i) => (
            <div key={i} className="blog-hero__stat">
              <b>{s.k}</b>
              <span className="n">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogPosts({ c }) {
  const [activeTag, setActiveTag] = useState("All");
  const posts = useMemo(() => {
    if (activeTag === "All") return c.blog.posts;
    return c.blog.posts.filter((p) => p.tag === activeTag);
  }, [activeTag, c.blog.posts]);

  return (
    <section className="section blog-section">
      <div className="shell">
        <div className="blog-filters">
          <div className="blog-filters__lbl"><span className="n">/ FILTER</span> · TAGS</div>
          <div className="blog-filters__chips">
            {c.blog.tags.map((t) => (
              <button key={t}
                className={"blog-filter " + (t === activeTag ? "is-active" : "")}
                onClick={() => setActiveTag(t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="blog-filters__count">
            <span className="n">{String(posts.length).padStart(2,"0")}</span> posts
          </div>
        </div>

        <div className="blog-grid">
          {posts.map((p) => (
            <article className="blog-card" key={p.n}>
              <div className="blog-card__hd">
                <span className="blog-card__num">{p.n}</span>
                <span className="blog-card__meta">{p.d} · {p.read}</span>
              </div>
              <H html={p.t} as="h2" className="blog-card__ttl" />
              <p className="blog-card__excerpt">{p.excerpt}</p>
              <div className="blog-card__foot">
                <div className="blog-card__chips">
                  {p.chips.map((c, i) => <span className="blog-card__chip" key={i}>{c}</span>)}
                </div>
                <span className="blog-card__cta">Read →</span>
              </div>
            </article>
          ))}
          {posts.length === 0 && (
            <div className="blog-empty">No posts under <b>{activeTag}</b> yet.</div>
          )}
        </div>
      </div>
    </section>
  );
}

function Newsletter({ c }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); if (email) { setSent(true); setTimeout(()=>setSent(false), 3500); } };
  return (
    <section className="section newsletter-section">
      <div className="shell">
        <div className="newsletter">
          <div>
            <div className="section__label"><span className="n">{c.blog.newsletter.label}</span></div>
            <H html={c.blog.newsletter.title} as="h2" className="newsletter__ttl" />
            <p className="newsletter__sub">{c.blog.newsletter.sub}</p>
            <div className="newsletter__foot">{c.blog.newsletter.foot}</div>
          </div>
          <form className="newsletter__form" onSubmit={submit}>
            <div className="lead__card__hd">
              <span><span className="n">/ SUBSCRIBE</span></span>
              <span>NO SPAM · ICT</span>
            </div>
            <input
              className="form__input newsletter__input"
              type="email"
              placeholder={c.blog.newsletter.placeholder}
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
            <button className="btn btn--cta btn--solid form__submit" type="submit">
              {sent ? "SUBSCRIBED ✓" : c.blog.newsletter.cta}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  Nav, Hero, Status, Work, Services, Quotes, Writing, Lead, Footer, Tweaks,
  BlogHero, BlogPosts, Newsletter,
});
