const { useState, useEffect } = React;
const DEFAULTS = {
  leadMode: "both",
  density: "normal",
  pricing: "off",
  cta: "solid",
  heroVariant: 0
};
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("gz_tweaks") || "{}");
    return { ...DEFAULTS, ...saved };
  } catch {
    return { ...DEFAULTS };
  }
}
function App() {
  const [state, setStateRaw] = useState(loadState());
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const setState = (s) => {
    setStateRaw(s);
    try {
      localStorage.setItem("gz_tweaks", JSON.stringify(s));
    } catch {
    }
  };
  useEffect(() => {
    document.body.dataset.density = state.density;
    document.body.dataset.pricing = state.pricing;
    document.body.dataset.cta = state.cta;
  }, [state]);
  useEffect(() => {
    if (window.location.search.includes("tweaks")) setTweaksOpen(true);
    const onKey = (e) => {
      if (e.key === "~" || e.key === "t" && e.metaKey) setTweaksOpen((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const raw = window.CONTENT;
  const c = {
    nav: raw.nav,
    hero: raw.hero,
    status: raw.status,
    work: raw.work,
    services: raw.services,
    quotes: raw.quotes,
    writing: raw.writing,
    footer: raw.footer,
    leadData: { ...raw.lead, formData: raw.lead.form, calData: raw.lead.cal }
  };
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  };
  const scrollToWriting = () => {
    window.location.href = "Blog.html";
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Nav, { c, onCTA: scrollToContact, activePage: "home" }), /* @__PURE__ */ React.createElement(
    Hero,
    {
      c,
      heroVariant: state.heroVariant,
      onCTA: scrollToContact,
      onSecondary: scrollToWriting
    }
  ), /* @__PURE__ */ React.createElement(Status, { c }), /* @__PURE__ */ React.createElement(Work, { c }), /* @__PURE__ */ React.createElement(Services, { c, onCTA: scrollToContact }), /* @__PURE__ */ React.createElement(Quotes, { c }), /* @__PURE__ */ React.createElement(Writing, { c }), /* @__PURE__ */ React.createElement(Lead, { c, leadMode: state.leadMode }), /* @__PURE__ */ React.createElement(Footer, { c }), /* @__PURE__ */ React.createElement(
    Tweaks,
    {
      open: tweaksOpen,
      setOpen: setTweaksOpen,
      state,
      setState
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
