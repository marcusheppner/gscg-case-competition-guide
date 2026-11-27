// Sidebar highlighting, mobile menu, and copy buttons for email templates.

(function () {
  const links = Array.from(document.querySelectorAll(".nav a[href^='#']"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const current = document.getElementById("current-section");

  function setActive(id) {
    links.forEach((link) => {
      const on = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", on);
      if (on && current) current.textContent = link.textContent;
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Mobile menu
  const sidebar = document.querySelector(".sidebar");
  const toggle = document.querySelector(".menu-toggle");
  if (toggle && sidebar) {
    toggle.addEventListener("click", () => {
      const open = sidebar.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.forEach((link) =>
      link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Copy buttons on email templates
  document.querySelectorAll(".email").forEach((box) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Copy";
    button.addEventListener("click", async () => {
      const clone = box.cloneNode(true);
      clone.querySelectorAll(".copy-btn").forEach((b) => b.remove());
      const text = clone.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied!";
        button.classList.add("done");
        setTimeout(() => {
          button.textContent = "Copy";
          button.classList.remove("done");
        }, 1800);
      } catch (e) {
        button.textContent = "Select & copy";
      }
    });
    box.appendChild(button);
  });

  // Open all templates when printing
  window.addEventListener("beforeprint", () => {
    document.querySelectorAll("details.template").forEach((d) => (d.open = true));
  });
})();
