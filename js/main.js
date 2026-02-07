(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (!navToggle || !nav) return;

  const setExpanded = (expanded) => {
    navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    document.body.classList.toggle("nav-open", expanded);
  };

  const isExpanded = () => navToggle.getAttribute("aria-expanded") === "true";

  navToggle.addEventListener("click", () => {
    setExpanded(!isExpanded());
  });

  // Close on link click (mobile)
  nav.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.matches("a")) setExpanded(false);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setExpanded(false);
  });

  // Reset menu state when resizing up
  const mq = window.matchMedia("(min-width: 768px)");
  const handleChange = () => {
    if (mq.matches) setExpanded(false);
  };

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", handleChange);
  } else {
    // Safari fallback
    mq.addListener(handleChange);
  }
})();
