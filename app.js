(() => {
  const STORAGE_KEY = "ku_site_lang";
  const buttons = Array.from(document.querySelectorAll("[data-set-lang]"));
  const blocks = Array.from(document.querySelectorAll("[data-lang-block]"));

  if (!buttons.length || !blocks.length) return;

  function detectInitialLang() {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") return saved;
    const navLang = (navigator.language || "tr").toLowerCase();
    return navLang.startsWith("tr") ? "tr" : "en";
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    for (const block of blocks) {
      const match = block.getAttribute("data-lang-block") === lang;
      block.classList.toggle("is-active", match);
    }
    for (const btn of buttons) {
      const active = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", String(active));
    }
  }

  applyLang(detectInitialLang());

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-set-lang");
      if (next !== "tr" && next !== "en") return;
      window.localStorage.setItem(STORAGE_KEY, next);
      applyLang(next);
    });
  }
})();
