window.dataLayer = window.dataLayer || [];

function showNotification(message, duration = 3000) {
  const el = document.getElementById("notification");
  if (!el) return;
  el.textContent = message;
  el.style.display = "block";
  setTimeout(() => {
    el.style.display = "none";
  }, duration);
}

(function () {
  const milestones = [25, 50, 75, 100];
  const reached = new Set();

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((scrollTop / docHeight) * 100);

    milestones.forEach((milestone) => {
      if (scrollPercent >= milestone && !reached.has(milestone)) {
        reached.add(milestone);
        dataLayer.push({
          event: "scroll_depth",
          scroll_percent: milestone,
          page_path: window.location.pathname,
        });
      }
    });
  });
})();

const pageLoadTime = Date.now();
window.addEventListener("beforeunload", () => {
  const timeSpent = Math.round((Date.now() - pageLoadTime) / 1000);
  dataLayer.push({
    event: "page_exit",
    time_on_page_seconds: timeSpent,
    page_path: window.location.pathname,
  });
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link && link.hostname !== window.location.hostname && link.href) {
    dataLayer.push({
      event: "outbound_click",
      link_url: link.href,
      link_text: link.textContent.trim(),
    });
  }
});
