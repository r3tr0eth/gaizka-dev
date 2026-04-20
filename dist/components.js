const { useState, useEffect, useMemo } = React;
const H = ({ html, as = "span", ...rest }) => React.createElement(as, { ...rest, dangerouslySetInnerHTML: { __html: html } });
function Nav({ c, onCTA, activePage }) {
  const isBlog = activePage === "blog";
  const links = [
    { key: "work", id: "work", label: c.nav.work, href: isBlog ? "index.html#work" : null },
    { key: "services", id: "services", label: c.nav.services, href: isBlog ? "index.html#services" : null },
    { key: "blog", id: null, label: c.nav.blog, href: "Blog.html" },
    { key: "about", id: "about", label: c.nav.about, href: isBlog ? "index.html#about" : null }
  ];
  const scroll = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  };
  return /* @__PURE__ */ React.createElement("nav", { className: "nav" }, /* @__PURE__ */ React.createElement("div", { className: "shell nav__inner" }, /* @__PURE__ */ React.createElement("a", { className: "brand", href: "index.html" }, /* @__PURE__ */ React.createElement("span", { className: "mk" }, "gz"), /* @__PURE__ */ React.createElement("span", null, "gaizka", /* @__PURE__ */ React.createElement("span", { className: "brand__slash" }, "/"), "dev")), /* @__PURE__ */ React.createElement("div", { className: "nav__links" }, links.map((l) => {
    const active = activePage === l.key;
    if (l.href) {
      return /* @__PURE__ */ React.createElement("a", { key: l.key, href: l.href, className: active ? "is-active" : "" }, l.label);
    }
    return /* @__PURE__ */ React.createElement("a", { key: l.key, onClick: () => scroll(l.id), className: active ? "is-active" : "" }, l.label);
  })), /* @__PURE__ */ React.createElement("div", { className: "nav__right" }, /* @__PURE__ */ React.createElement("button", { className: "btn btn--cta btn--solid", onClick: onCTA }, c.nav.cta, " \u2192"))));
}
function Hero({ c, heroVariant, onCTA, onSecondary }) {
  const title = c.hero.titles[heroVariant % c.hero.titles.length];
  return /* @__PURE__ */ React.createElement("section", { className: "hero", id: "top" }, /* @__PURE__ */ React.createElement("div", { className: "hero__grid" }), /* @__PURE__ */ React.createElement("div", { className: "hero__scan" }), /* @__PURE__ */ React.createElement("div", { className: "shell", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("div", { className: "hero__tag" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), /* @__PURE__ */ React.createElement("span", null, c.hero.status), /* @__PURE__ */ React.createElement("span", { className: "sep" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, c.hero.coords)), /* @__PURE__ */ React.createElement(H, { html: title.html, as: "h1", className: "hero__title" }), /* @__PURE__ */ React.createElement("p", { className: "hero__sub" }, c.hero.sub), /* @__PURE__ */ React.createElement("div", { className: "hero__ctas" }, /* @__PURE__ */ React.createElement("button", { className: "btn btn--cta btn--solid btn--lg", onClick: onCTA }, c.hero.cta, " \u2192"), /* @__PURE__ */ React.createElement("a", { className: "btn btn--cta-secondary btn--outline btn--lg", href: "Blog.html", style: { display: "inline-flex" } }, c.hero.ctaSecondary)), /* @__PURE__ */ React.createElement("div", { className: "hero__meta" }, c.hero.meta.map((m, i) => /* @__PURE__ */ React.createElement("div", { key: i }, /* @__PURE__ */ React.createElement("b", null, m.k), /* @__PURE__ */ React.createElement("span", { className: m.accent ? "n" : "" }, m.v)))), /* @__PURE__ */ React.createElement("div", { className: "hero__strip" }, /* @__PURE__ */ React.createElement("b", null, c.hero.strip), c.hero.logos.map((l, i) => /* @__PURE__ */ React.createElement("span", { key: i }, l)))));
}
function Status({ c }) {
  return /* @__PURE__ */ React.createElement("section", { className: "section", id: "status" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "section__head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.status.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.status.title, as: "h2", className: "section__title" })), /* @__PURE__ */ React.createElement(H, { html: c.status.aside, className: "section__aside" })), /* @__PURE__ */ React.createElement("div", { className: "status" }, c.status.cells.map((cell, i) => /* @__PURE__ */ React.createElement("div", { className: "status__cell", key: i }, /* @__PURE__ */ React.createElement("div", { className: "status__k" }, /* @__PURE__ */ React.createElement("span", { className: "dot " + (cell.dot === "amber" ? "dot--amber" : "") }), cell.k), /* @__PURE__ */ React.createElement(H, { html: cell.v, className: "status__v" }), /* @__PURE__ */ React.createElement("div", { className: "status__sub" }, cell.sub))))));
}
function Work({ c }) {
  return /* @__PURE__ */ React.createElement("section", { className: "section", id: "work" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "section__head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.work.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.work.title, as: "h2", className: "section__title" })), /* @__PURE__ */ React.createElement(H, { html: c.work.aside, className: "section__aside" })), /* @__PURE__ */ React.createElement("div", { className: "work" }, c.work.cases.map((cs) => /* @__PURE__ */ React.createElement("div", { className: "case", key: cs.idx }, /* @__PURE__ */ React.createElement("div", { className: "case__idx" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, cs.idx), "CASE STUDY"), /* @__PURE__ */ React.createElement("div", { className: "case__body" }, /* @__PURE__ */ React.createElement("span", { className: "case__role" }, cs.role), /* @__PURE__ */ React.createElement(H, { html: cs.title, as: "h3" }), /* @__PURE__ */ React.createElement("p", { className: "case__desc" }, cs.desc), /* @__PURE__ */ React.createElement("div", { className: "case__stack" }, cs.chips.map((ch, i) => /* @__PURE__ */ React.createElement("span", { className: "case__chip", key: i }, ch)))), /* @__PURE__ */ React.createElement("div", { className: "case__metrics" }, cs.metrics.map((m, i) => /* @__PURE__ */ React.createElement("div", { className: "case__metric", key: i }, /* @__PURE__ */ React.createElement("span", { className: "n" }, m.n), /* @__PURE__ */ React.createElement("span", { className: "lbl" }, m.lbl)))))))));
}
function Services({ c, onCTA }) {
  return /* @__PURE__ */ React.createElement("section", { className: "section", id: "services" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "section__head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.services.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.services.title, as: "h2", className: "section__title" })), /* @__PURE__ */ React.createElement(H, { html: c.services.aside, className: "section__aside" })), /* @__PURE__ */ React.createElement("div", { className: "services" }, c.services.items.map((s) => /* @__PURE__ */ React.createElement("div", { className: "svc", key: s.n }, /* @__PURE__ */ React.createElement("span", { className: "svc__tick tl" }), /* @__PURE__ */ React.createElement("span", { className: "svc__tick tr" }), /* @__PURE__ */ React.createElement("span", { className: "svc__tick bl" }), /* @__PURE__ */ React.createElement("span", { className: "svc__tick br" }), /* @__PURE__ */ React.createElement("div", { className: "svc__k" }, /* @__PURE__ */ React.createElement("span", null, "/ ", s.n, " \xB7 ", s.tag), /* @__PURE__ */ React.createElement("span", { className: "n" }, "\u25CF")), /* @__PURE__ */ React.createElement(H, { html: s.ttl, as: "h3", className: "svc__ttl" }), /* @__PURE__ */ React.createElement("p", { className: "svc__desc" }, s.desc), /* @__PURE__ */ React.createElement("ul", { className: "svc__list" }, s.list.map((li, i) => /* @__PURE__ */ React.createElement("li", { key: i }, li))), /* @__PURE__ */ React.createElement("div", { className: "svc__foot" }, /* @__PURE__ */ React.createElement("span", { className: "svc__from" }, /* @__PURE__ */ React.createElement("span", { className: "svc__from-price" }, /* @__PURE__ */ React.createElement("b", null, s.fromPrice)), /* @__PURE__ */ React.createElement("span", { className: "svc__from-quote" }, s.fromQuote)), /* @__PURE__ */ React.createElement("a", { className: "svc__cta", onClick: onCTA }, s.cta, " \u2192")))))));
}
function Quotes({ c }) {
  return /* @__PURE__ */ React.createElement("section", { className: "section section--alt", id: "quotes" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "section__head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.quotes.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.quotes.title, as: "h2", className: "section__title" })), /* @__PURE__ */ React.createElement(H, { html: c.quotes.aside, className: "section__aside" })), /* @__PURE__ */ React.createElement("div", { className: "quotes" }, c.quotes.items.map((q, i) => /* @__PURE__ */ React.createElement("div", { className: "quote", key: i }, /* @__PURE__ */ React.createElement("div", { className: "quote__mark" }, "\u201C"), /* @__PURE__ */ React.createElement(H, { html: q.body, as: "p", className: "quote__body" }), /* @__PURE__ */ React.createElement("div", { className: "quote__who" }, /* @__PURE__ */ React.createElement("div", { className: "quote__avatar" }, q.initials), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "quote__name" }, q.name), /* @__PURE__ */ React.createElement("div", { className: "quote__role" }, q.role))))))));
}
function Writing({ c }) {
  return /* @__PURE__ */ React.createElement("section", { className: "section", id: "writing" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "section__head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.writing.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.writing.title, as: "h2", className: "section__title" })), /* @__PURE__ */ React.createElement("div", { className: "section__aside" }, /* @__PURE__ */ React.createElement(H, { html: c.writing.aside }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12 } }, /* @__PURE__ */ React.createElement("a", { href: "Blog.html", className: "writing__all" }, "Read all posts \u2192")))), /* @__PURE__ */ React.createElement("div", { className: "writing" }, c.writing.posts.map((p) => /* @__PURE__ */ React.createElement("a", { className: "post-row", key: p.n, href: "Blog.html" }, /* @__PURE__ */ React.createElement("div", { className: "post-row__num" }, p.n), /* @__PURE__ */ React.createElement(H, { html: p.t, className: "post-row__ttl" }), /* @__PURE__ */ React.createElement("div", { className: "post-row__tags" }, p.tags), /* @__PURE__ */ React.createElement("div", { className: "post-row__date" }, p.d))))));
}
function LeadForm({ c }) {
  const [sel, setSel] = useState(/* @__PURE__ */ new Set([c.form.scopeOpts[0]]));
  const [sent, setSent] = useState(false);
  const toggle = (o) => {
    const next = new Set(sel);
    next.has(o) ? next.delete(o) : next.add(o);
    setSel(next);
  };
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };
  return /* @__PURE__ */ React.createElement("form", { className: "lead__card", onSubmit: submit }, /* @__PURE__ */ React.createElement("div", { className: "lead__card__hd" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "n" }, "/ A"), " \xB7 PROJECT BRIEF"), /* @__PURE__ */ React.createElement("span", null, "ENCRYPTED \xB7 256")), /* @__PURE__ */ React.createElement("div", { className: "form__row" }, /* @__PURE__ */ React.createElement("div", { className: "form__field" }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.name, " ", /* @__PURE__ */ React.createElement("span", { className: "req" }, "*")), /* @__PURE__ */ React.createElement("input", { className: "form__input", placeholder: "Ada Lovelace", required: true })), /* @__PURE__ */ React.createElement("div", { className: "form__field" }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.company), /* @__PURE__ */ React.createElement("input", { className: "form__input", placeholder: "Acme Corp" }))), /* @__PURE__ */ React.createElement("div", { className: "form__row" }, /* @__PURE__ */ React.createElement("div", { className: "form__field" }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.email, " ", /* @__PURE__ */ React.createElement("span", { className: "req" }, "*")), /* @__PURE__ */ React.createElement("input", { className: "form__input", type: "email", placeholder: "you@company.com", required: true })), /* @__PURE__ */ React.createElement("div", { className: "form__field" }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.budget), /* @__PURE__ */ React.createElement("select", { className: "form__select" }, /* @__PURE__ */ React.createElement("option", null, "\u2014"), /* @__PURE__ */ React.createElement("option", null, "< $10K"), /* @__PURE__ */ React.createElement("option", null, "$10\u201325K"), /* @__PURE__ */ React.createElement("option", null, "$25\u201375K"), /* @__PURE__ */ React.createElement("option", null, "> $75K")))), /* @__PURE__ */ React.createElement("div", { className: "form__field", style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.scope), /* @__PURE__ */ React.createElement("div", { className: "form__chips" }, c.form.scopeOpts.map((o) => /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      key: o,
      className: "form__chip " + (sel.has(o) ? "is-active" : ""),
      onClick: () => toggle(o)
    },
    o
  )))), /* @__PURE__ */ React.createElement("div", { className: "form__field form__field--full" }, /* @__PURE__ */ React.createElement("label", { className: "form__label" }, c.form.msg, " ", /* @__PURE__ */ React.createElement("span", { className: "req" }, "*")), /* @__PURE__ */ React.createElement("textarea", { className: "form__textarea", placeholder: c.form.msgPh, required: true })), /* @__PURE__ */ React.createElement("button", { className: "btn btn--cta btn--solid form__submit", type: "submit" }, sent ? "SENT \u2713  \xB7 I'LL REPLY SHORTLY" : c.form.submit), /* @__PURE__ */ React.createElement("div", { className: "form__foot" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "dot" }), c.form.reply), /* @__PURE__ */ React.createElement("span", null, "GZ \xB7 2026")));
}
function LeadCalendar({ c }) {
  const days = useMemo(() => {
    const dows = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const out = [];
    const now = new Date(2026, 3, 20);
    for (let i = 0; i < 8; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      out.push({ dow: dows[d.getDay()], num: d.getDate(), wk: d.getDay() === 0 || d.getDay() === 6 });
    }
    return out;
  }, []);
  const [day, setDay] = useState(1);
  const slots = ["09:30", "10:00", "10:30", "11:00", "14:00", "14:30", "15:30", "16:00"];
  const taken = /* @__PURE__ */ new Set(["10:00", "14:30"]);
  const [slot, setSlot] = useState(null);
  return /* @__PURE__ */ React.createElement("div", { className: "lead__card" }, /* @__PURE__ */ React.createElement("div", { className: "lead__card__hd" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "n" }, "/ B"), " \xB7 BOOK INTRO \u2014 30 MIN"), /* @__PURE__ */ React.createElement("span", null, "CALENDLY")), /* @__PURE__ */ React.createElement("div", { className: "cal" }, /* @__PURE__ */ React.createElement("div", { className: "cal__slot-grid" }, days.map((d, i) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: i,
      className: "cal__day " + (i === day ? "is-active " : "") + (d.wk ? "is-disabled" : ""),
      onClick: () => !d.wk && setDay(i)
    },
    /* @__PURE__ */ React.createElement("div", { className: "cal__dow" }, d.dow),
    /* @__PURE__ */ React.createElement("div", { className: "cal__dnum" }, d.num.toString().padStart(2, "0"))
  ))), /* @__PURE__ */ React.createElement("div", { className: "cal__slots" }, slots.map((s) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: s,
      className: "cal__slot " + (taken.has(s) ? "is-taken " : "") + (slot === s ? "is-selected" : ""),
      onClick: () => !taken.has(s) && setSlot(s)
    },
    s
  ))), /* @__PURE__ */ React.createElement("div", { className: "cal__tz" }, /* @__PURE__ */ React.createElement("span", null, c.cal.tz), /* @__PURE__ */ React.createElement("span", { className: "n" }, c.cal.powered)), /* @__PURE__ */ React.createElement(
    "a",
    {
      className: "btn btn--cta btn--solid form__submit",
      href: "https://calendly.com/gaizkajimenez",
      target: "_blank",
      rel: "noreferrer",
      style: { justifyContent: "center" }
    },
    slot ? `${c.cal.book.replace("\u2192", "")} ${slot} \u2192` : c.cal.book
  )));
}
function Lead({ c, leadMode }) {
  return /* @__PURE__ */ React.createElement("section", { className: "lead", id: "contact" }, /* @__PURE__ */ React.createElement("div", { className: "lead__grid" }), /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "lead__inner" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement(H, { html: c.leadData.label.replace(/\/ (\d+)/, '<span class="n">/ $1</span>') })), /* @__PURE__ */ React.createElement(H, { html: c.leadData.title, as: "h2", className: "lead__ttl" }), /* @__PURE__ */ React.createElement("p", { className: "lead__sub" }, c.leadData.sub), /* @__PURE__ */ React.createElement("ul", { className: "lead__bullets" }, c.leadData.bullets.map((b, i) => /* @__PURE__ */ React.createElement("li", { key: i }, b)))), /* @__PURE__ */ React.createElement("div", null, leadMode === "both" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(LeadForm, { c: c.leadData }), /* @__PURE__ */ React.createElement("div", { style: { height: 20 } }), /* @__PURE__ */ React.createElement(LeadCalendar, { c: c.leadData })), leadMode === "form" && /* @__PURE__ */ React.createElement(LeadForm, { c: c.leadData }), leadMode === "cal" && /* @__PURE__ */ React.createElement(LeadCalendar, { c: c.leadData })))));
}
function Footer({ c }) {
  const workHrefs = ["#contact", "#contact", "#services", "#services"];
  const followLinks = [
    { label: "GitHub", href: "https://github.com/r3tr0eth" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gaizkajimenez/" },
    { label: "RSS", href: "#" }
  ];
  const navHrefs = {
    "Work": "index.html#work",
    "Services": "index.html#services",
    "Blog": "Blog.html",
    "About": "index.html#about",
    "Contact": "index.html#contact"
  };
  return /* @__PURE__ */ React.createElement("footer", { className: "section", id: "about", style: { borderBottom: 0, paddingBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { className: "shell foot" }, /* @__PURE__ */ React.createElement("div", { className: "foot__top" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "foot__brand" }, "gaizka", /* @__PURE__ */ React.createElement("em", null, "/"), "dev"), /* @__PURE__ */ React.createElement("div", { className: "foot__tag" }, c.footer.tag), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-muted)", letterSpacing: ".1em", textTransform: "uppercase" } }, "jimenezgaizka13@pm.me")), /* @__PURE__ */ React.createElement("div", { className: "foot__col" }, /* @__PURE__ */ React.createElement("h4", null, c.footer.nav), c.footer.navItems.map((x, i) => /* @__PURE__ */ React.createElement("a", { key: i, href: navHrefs[x] || "#" }, x))), /* @__PURE__ */ React.createElement("div", { className: "foot__col" }, /* @__PURE__ */ React.createElement("h4", null, c.footer.work), c.footer.workItems.map((x, i) => /* @__PURE__ */ React.createElement("a", { key: i, href: workHrefs[i] || "#contact" }, x))), /* @__PURE__ */ React.createElement("div", { className: "foot__col" }, /* @__PURE__ */ React.createElement("h4", null, c.footer.follow), followLinks.map((l) => /* @__PURE__ */ React.createElement("a", { key: l.label, href: l.href, target: l.href.startsWith("http") ? "_blank" : void 0, rel: "noreferrer" }, l.label)))), /* @__PURE__ */ React.createElement("div", { className: "foot__bot" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, "gz/"), " \xB7 ", c.footer.bot), /* @__PURE__ */ React.createElement("div", { className: "coord" }, "\u25CF ", /* @__PURE__ */ React.createElement("span", { className: "n" }, c.footer.coord)))));
}
function Tweaks({ open, setOpen, state, setState }) {
  const groups = [
    { k: "leadMode", lbl: "Lead capture", opts: [["form", "Form"], ["cal", "Calendar"], ["both", "Both"]] },
    { k: "density", lbl: "Density", opts: [["dense", "Dense"], ["normal", "Normal"], ["spacious", "Spacious"]] },
    { k: "pricing", lbl: "Pricing display", opts: [["off", "Quote"], ["on", "Show"]] },
    { k: "cta", lbl: "CTA style", opts: [["solid", "Solid"], ["outline", "Outline"], ["both", "Both"]] },
    { k: "heroVariant", lbl: "Hero copy", opts: [[0, "V1"], [1, "V2"], [2, "V3"], [3, "V4"]] }
  ];
  return /* @__PURE__ */ React.createElement("div", { className: "tweaks" + (open ? " is-open" : "") }, /* @__PURE__ */ React.createElement("div", { className: "tweaks__hd" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "n" }, "\u25CF"), " TWEAKS"), /* @__PURE__ */ React.createElement("button", { className: "tweaks__close", onClick: () => setOpen(false) }, "\xD7")), /* @__PURE__ */ React.createElement("div", { className: "tweaks__body" }, groups.map((g) => /* @__PURE__ */ React.createElement("div", { className: "tweak", key: g.k }, /* @__PURE__ */ React.createElement("span", { className: "tweak__lbl" }, g.lbl), /* @__PURE__ */ React.createElement("div", { className: "tweak__opts" }, g.opts.map(([v, label]) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: String(v),
      className: state[g.k] === v ? "is-active" : "",
      onClick: () => setState({ ...state, [g.k]: v })
    },
    label
  )))))));
}
function BlogHero({ c }) {
  return /* @__PURE__ */ React.createElement("section", { className: "blog-hero" }, /* @__PURE__ */ React.createElement("div", { className: "hero__grid" }), /* @__PURE__ */ React.createElement("div", { className: "hero__scan" }), /* @__PURE__ */ React.createElement("div", { className: "shell", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("div", { className: "blog-hero__label" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, c.blog.heroLabel)), /* @__PURE__ */ React.createElement(H, { html: c.blog.heroTitle, as: "h1", className: "blog-hero__title" }), /* @__PURE__ */ React.createElement("p", { className: "blog-hero__sub" }, c.blog.heroSub), /* @__PURE__ */ React.createElement("div", { className: "blog-hero__stats" }, c.blog.heroStats.map((s, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "blog-hero__stat" }, /* @__PURE__ */ React.createElement("b", null, s.k), /* @__PURE__ */ React.createElement("span", { className: "n" }, s.v))))));
}
function BlogPosts({ c }) {
  const [activeTag, setActiveTag] = useState("All");
  const posts = useMemo(() => {
    if (activeTag === "All") return c.blog.posts;
    return c.blog.posts.filter((p) => p.tag === activeTag);
  }, [activeTag, c.blog.posts]);
  return /* @__PURE__ */ React.createElement("section", { className: "section blog-section" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "blog-filters" }, /* @__PURE__ */ React.createElement("div", { className: "blog-filters__lbl" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, "/ FILTER"), " \xB7 TAGS"), /* @__PURE__ */ React.createElement("div", { className: "blog-filters__chips" }, c.blog.tags.map((t) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: t,
      className: "blog-filter " + (t === activeTag ? "is-active" : ""),
      onClick: () => setActiveTag(t)
    },
    t
  ))), /* @__PURE__ */ React.createElement("div", { className: "blog-filters__count" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, String(posts.length).padStart(2, "0")), " posts")), /* @__PURE__ */ React.createElement("div", { className: "blog-grid" }, posts.map((p) => /* @__PURE__ */ React.createElement("article", { className: "blog-card", key: p.n }, /* @__PURE__ */ React.createElement("div", { className: "blog-card__hd" }, /* @__PURE__ */ React.createElement("span", { className: "blog-card__num" }, p.n), /* @__PURE__ */ React.createElement("span", { className: "blog-card__meta" }, p.d, " \xB7 ", p.read)), /* @__PURE__ */ React.createElement(H, { html: p.t, as: "h2", className: "blog-card__ttl" }), /* @__PURE__ */ React.createElement("p", { className: "blog-card__excerpt" }, p.excerpt), /* @__PURE__ */ React.createElement("div", { className: "blog-card__foot" }, /* @__PURE__ */ React.createElement("div", { className: "blog-card__chips" }, p.chips.map((c2, i) => /* @__PURE__ */ React.createElement("span", { className: "blog-card__chip", key: i }, c2))), /* @__PURE__ */ React.createElement("span", { className: "blog-card__cta" }, "Read \u2192")))), posts.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "blog-empty" }, "No posts under ", /* @__PURE__ */ React.createElement("b", null, activeTag), " yet."))));
}
function Newsletter({ c }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email) {
      setSent(true);
      setTimeout(() => setSent(false), 3500);
    }
  };
  return /* @__PURE__ */ React.createElement("section", { className: "section newsletter-section" }, /* @__PURE__ */ React.createElement("div", { className: "shell" }, /* @__PURE__ */ React.createElement("div", { className: "newsletter" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section__label" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, c.blog.newsletter.label)), /* @__PURE__ */ React.createElement(H, { html: c.blog.newsletter.title, as: "h2", className: "newsletter__ttl" }), /* @__PURE__ */ React.createElement("p", { className: "newsletter__sub" }, c.blog.newsletter.sub), /* @__PURE__ */ React.createElement("div", { className: "newsletter__foot" }, c.blog.newsletter.foot)), /* @__PURE__ */ React.createElement("form", { className: "newsletter__form", onSubmit: submit }, /* @__PURE__ */ React.createElement("div", { className: "lead__card__hd" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("span", { className: "n" }, "/ SUBSCRIBE")), /* @__PURE__ */ React.createElement("span", null, "NO SPAM \xB7 ICT")), /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "form__input newsletter__input",
      type: "email",
      placeholder: c.blog.newsletter.placeholder,
      value: email,
      onChange: (e) => setEmail(e.target.value),
      required: true
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "btn btn--cta btn--solid form__submit", type: "submit" }, sent ? "SUBSCRIBED \u2713" : c.blog.newsletter.cta)))));
}
Object.assign(window, {
  Nav,
  Hero,
  Status,
  Work,
  Services,
  Quotes,
  Writing,
  Lead,
  Footer,
  Tweaks,
  BlogHero,
  BlogPosts,
  Newsletter
});
