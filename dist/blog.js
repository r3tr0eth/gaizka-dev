function BlogApp() {
  const raw = window.CONTENT;
  const c = {
    nav: raw.nav,
    footer: raw.footer,
    blog: raw.blog
  };
  const goContact = () => {
    window.location.href = "index.html#contact";
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Nav, { c, onCTA: goContact, activePage: "blog" }), /* @__PURE__ */ React.createElement(BlogHero, { c }), /* @__PURE__ */ React.createElement(BlogPosts, { c }), /* @__PURE__ */ React.createElement(Newsletter, { c }), /* @__PURE__ */ React.createElement(Footer, { c }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(BlogApp, null));
