(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const items = [...document.querySelectorAll(".nav-item")];
  function closeSubmenus(except) {
    items.forEach(item => {
      if (item === except) return;
      item.classList.remove("is-open");
      item.querySelector(".submenu-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
  function closeMenu() {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    closeSubmenus();
  }
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    if (!open) closeSubmenus();
  });
  items.forEach(item => item.querySelector(".submenu-toggle")?.addEventListener("click", () => {
    const open = !item.classList.contains("is-open");
    closeSubmenus(item);
    item.classList.toggle("is-open", open);
    item.querySelector(".submenu-toggle").setAttribute("aria-expanded", String(open));
  }));
  document.addEventListener("click", event => {
    if (!event.target.closest(".site-header")) closeMenu();
    else if (event.target.closest(".main-nav a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const openSub = document.querySelector(".nav-item.is-open .submenu-toggle");
    if (openSub) { closeSubmenus(); openSub.focus(); }
    else if (nav?.classList.contains("is-open")) { closeMenu(); menuButton.focus(); }
  });
  window.matchMedia("(min-width: 851px)").addEventListener("change", closeMenu);
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = String(new Date().getFullYear()); });
  const email = window.INDURAX_CONFIG?.email?.trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll("[data-email]").forEach(el => {
      const a = document.createElement("a");
      a.href = "mailto:" + email;
      a.textContent = email;
      el.replaceChildren(a);
    });
    document.querySelectorAll("[data-email-note]").forEach(el => {
      el.textContent = "전화 또는 이메일로 문의해 주세요.";
    });
  }
  const sideLinks = [...document.querySelectorAll(".side-nav a[href^='#']")];
  if (sideLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const entry = entries.find(item => item.isIntersecting);
      if (!entry) return;
      sideLinks.forEach(link => {
        const active = link.hash === "#" + entry.target.id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, {rootMargin: "-110px 0px -55% 0px", threshold: 0});
    document.querySelectorAll(".doc-section[id]").forEach(section => observer.observe(section));
  }
})();
