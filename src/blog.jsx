/* Blog page root. */
function BlogApp() {
  const raw = window.CONTENT;
  const c = {
    nav: raw.nav,
    footer: raw.footer,
    blog: raw.blog,
  };
  const goContact = () => { window.location.href = "index.html#contact"; };
  return (
    <>
      <Nav c={c} onCTA={goContact} activePage="blog" />
      <BlogHero c={c} />
      <BlogPosts c={c} />
      <Newsletter c={c} />
      <Footer c={c} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BlogApp />);
