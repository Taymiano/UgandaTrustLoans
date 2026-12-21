
(() => {
  "use strict";

  // Prevent this website from being embedded in another website.
  if (window.self !== window.top) {
    window.top.location = window.self.location;
  }

  // Remove potentially dangerous URL schemes from links.
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href") || "";

    if (/^\s*javascript:/i.test(href)) {
      link.removeAttribute("href");
    }
  });

  // Report browser security policy violations.
  document.addEventListener("securitypolicyviolation", event => {
    console.warn("Security policy violation:", event.violatedDirective);
  });

  console.info("Website security checks initialised.");
})();
