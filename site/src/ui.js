document.addEventListener("astro:page-load", () => {
  const nav = document.querySelector("header"),
    toggle = document.querySelector("#toggle"),
    menu = document.querySelector("#menus");
  const groups = [...nav.querySelectorAll(".group")];
  const mobile = matchMedia("(max-width: 860px)");
  let timer;
  function show(active) {
    clearTimeout(timer);
    groups.forEach((group) => {
      const open = group === active;
      group.querySelector("button").ariaExpanded = String(open);
      group.querySelector(".panel").inert = !open;
    });
  }
  function close() {
    show(null);
    menu.classList.remove("open");
    toggle.ariaExpanded = "false";
  }
  toggle.onclick = () => {
    if (menu.classList.contains("open")) close();
    else {
      menu.classList.add("open");
      toggle.ariaExpanded = "true";
      show(groups[0]);
      requestAnimationFrame(() =>
        groups[0].querySelector("button").focus({ preventScroll: true }),
      );
    }
  };
  groups.forEach((group) => {
    const button = group.querySelector("button");
    button.onclick = (e) =>
      show(
        button.ariaExpanded === "true" && (mobile.matches || !e.detail)
          ? null
          : group,
      );
    group.onpointerenter = (e) => {
      if (!mobile.matches && e.pointerType === "mouse") show(group);
    };
    group.onpointerleave = () => {
      if (!mobile.matches) timer = setTimeout(() => show(null), 180);
    };
  });
  nav.onfocusout = (e) => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) close();
  };
  document.onpointerdown = (e) => {
    if (!nav.contains(e.target)) close();
  };
  document.onkeydown = (e) => {
    if (e.key === "Escape") {
      const focus = mobile.matches
        ? toggle
        : nav.querySelector(".group button[aria-expanded=true]");
      close();
      focus?.focus();
    }
  };
  nav.onclick = (e) => {
    if (e.target.closest("a")) close();
  };
  window.onscroll = () => nav.classList.toggle("compact", scrollY > 40);
  window.onscroll();
  mobile.onchange = close;
  document.addEventListener(
    "astro:before-swap",
    () => {
      mobile.onchange = null;
    },
    { once: true },
  );
  const aside = document.querySelector("aside details");
  if (aside) aside.open = !mobile.matches;
  const toc = document.querySelector(".toc");
  if (toc) {
    document.querySelectorAll("article h2").forEach((h, i) => {
      h.id ||= "section-" + i;
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      toc.append(a);
    });
    if (!toc.querySelector("a")) toc.hidden = true;
  }
  document.querySelectorAll("pre:not([data-no-copy])").forEach((pre) => {
    if (pre.closest("[data-no-copy],.copybox")) return;
    const box = document.createElement("div"),
      btn = document.createElement("button");
    box.className = "copybox";
    pre.before(box);
    box.append(pre, btn);
    const icon =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3V16H5"/></svg>';
    btn.innerHTML = icon;
    btn.ariaLabel = "Copy to clipboard";
    btn.setAttribute("aria-live", "polite");
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        btn.textContent = "✓";
        btn.ariaLabel = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        btn.textContent = "!";
        btn.ariaLabel = "Text selected. Copy manually";
      }
      setTimeout(() => {
        btn.innerHTML = icon;
        btn.ariaLabel = "Copy to clipboard";
      }, 1800);
    };
  });
});

document.addEventListener("astro:page-load", () => {
  const wordmark = document.querySelector(".wordmark");
  if (!wordmark || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  wordmark.classList.add("waiting");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.3) return;
    wordmark.classList.replace("waiting", "typing");
    observer.disconnect();
  }, { threshold: 0.3 });
  observer.observe(wordmark);
  document.addEventListener("astro:before-swap", () => observer.disconnect(), { once: true });
});
