(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const desktop = window.matchMedia("(min-width: 851px)");
  const items = [...document.querySelectorAll(".nav-item")];
  function setOpen(item, open) {
    item.classList.toggle("is-open", open);
    if (item.querySelector(".submenu")) {
      item.querySelector(":scope > a").setAttribute("aria-expanded", String(!desktop.matches || open));
    }
  }
  function closeSubmenus(except) {
    items.forEach(item => { if (item !== except) setOpen(item, false); });
  }
  function openItem(item) {
    closeSubmenus(item);
    setOpen(item, true);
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
    closeSubmenus();
  });
  items.forEach(item => {
    const link = item.querySelector(":scope > a");
    const sub = item.querySelector(".submenu");
    if (!sub) return;
    item.addEventListener("pointerenter", event => {
      if (desktop.matches && event.pointerType !== "touch") openItem(item);
    });
    item.addEventListener("pointerleave", event => {
      if (event.pointerType !== "touch") setOpen(item, false);
    });
    item.addEventListener("focusin", () => openItem(item));
    item.addEventListener("focusout", event => {
      if (!item.contains(event.relatedTarget)) setOpen(item, false);
    });
    link.addEventListener("keydown", event => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        openItem(item);
        sub.querySelector("a")?.focus();
      }
    });
    let touchWasOpen = false;
    link.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch") touchWasOpen = item.classList.contains("is-open");
    });
    link.addEventListener("click", event => {
      if (desktop.matches && event.pointerType === "touch" && !touchWasOpen) {
        event.preventDefault();
        event.stopPropagation();
        openItem(item);
      }
    });
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".site-header") || event.target.closest(".main-nav a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const item = document.activeElement.closest(".nav-item");
    if (desktop.matches && item?.querySelector(".submenu")) {
      item.querySelector(":scope > a").focus();
      closeSubmenus();
    } else {
      closeMenu();
      if (!desktop.matches) menuButton?.focus();
    }
  });
  desktop.addEventListener("change", closeMenu);
  closeSubmenus();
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
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("motion-pending");
        entry.target.classList.add("motion-visible");
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
    document.querySelectorAll("main > section:not(.hero), .doc-section > *, .footer-top").forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("motion-pending");
      reveal.observe(element);
    });
    const showAll = () => {
      reveal.disconnect();
      document.querySelectorAll(".motion-pending").forEach(element => element.classList.remove("motion-pending"));
    };
    reducedMotion.addEventListener("change", showAll);
    document.addEventListener("focusin", event => {
      const pending = event.target.closest(".motion-pending");
      if (pending) { pending.classList.remove("motion-pending"); reveal.unobserve(pending); }
    });
    window.addEventListener("beforeprint", showAll);
    window.addEventListener("pageshow", event => { if (event.persisted) showAll(); });
  }
})();
