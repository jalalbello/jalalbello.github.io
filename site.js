(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toTop = document.querySelector(".to-top");

  const onScroll = () => {
    if (!toTop) return;
    toTop.classList.toggle("is-visible", window.scrollY > 520);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  if (reduce || !("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-reveal]").forEach((node) => {
      node.classList.add("is-in");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
})();
