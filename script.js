/* ==========================================================================
   AI Prompts – Ransomware Documentation Interface
   Interactive client-side enhancements (safe, zero external dependencies)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("readingProgress");
  const backToTopBtn = document.getElementById("backToTop");
  const navPills = Array.from(document.querySelectorAll(".nav-pill"));
  const sections = Array.from(document.querySelectorAll(".doc-section"));
  const accordionButtons = Array.from(document.querySelectorAll(".accordion-btn"));
  const toggleAllBtn = document.getElementById("toggleAllDetails");

  /* Update scroll progress bar and Back to Top visibility */
  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollTop > 280);
    }

    /* Highlight active section pill while scrolling */
    let currentSectionId = sections[0] ? sections[0].id : "";
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 160) {
        currentSectionId = section.id;
      }
    }

    navPills.forEach((pill) => {
      const isActive = pill.getAttribute("data-target") === currentSectionId;
      pill.classList.toggle("is-active", isActive);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* Smooth navigation click state */
  navPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetId = pill.getAttribute("data-target");
      navPills.forEach((p) => {
        p.classList.toggle("is-active", p.getAttribute("data-target") === targetId);
      });
    });
  });

  /* Back to top action */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Toggle individual accordion panel */
  function setAccordionState(btn, expand) {
    const panelId = btn.getAttribute("data-accordion");
    const panel = document.getElementById(panelId);
    const icon = btn.querySelector(".accordion-icon");
    if (!panel) return;

    btn.setAttribute("aria-expanded", String(expand));
    panel.hidden = !expand;
    if (icon) {
      icon.textContent = expand ? "−" : "+";
    }
  }

  function syncToggleAllButton() {
    if (!toggleAllBtn || accordionButtons.length === 0) return;
    const allExpanded = accordionButtons.every(
      (btn) => btn.getAttribute("aria-expanded") === "true"
    );
    toggleAllBtn.setAttribute("aria-expanded", String(allExpanded));
    toggleAllBtn.textContent = allExpanded
      ? "Collapse All Summaries"
      : "Expand All Summaries";
  }

  accordionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      setAccordionState(btn, !isExpanded);
      syncToggleAllButton();
    });
  });

  /* Expand / Collapse all summary panels */
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const allExpanded = accordionButtons.every(
        (btn) => btn.getAttribute("aria-expanded") === "true"
      );
      accordionButtons.forEach((btn) => setAccordionState(btn, !allExpanded));
      syncToggleAllButton();
    });
  }
});
