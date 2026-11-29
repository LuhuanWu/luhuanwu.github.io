// Keep event status current even when the static site has not been rebuilt.
(() => {
  const rows = document.querySelectorAll(".news [data-event-end]");
  if (!rows.length) return;

  let timer;
  function updatePastEvents() {
    const now = new Date();
    // Compare calendar dates in the visitor's local timezone, not UTC dates.
    const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
    rows.forEach((row) => {
      const end = row.dataset.eventEnd;
      // The event stays current through its last day, including multi-day events.
      row.classList.toggle("is-past", /^\d{4}-\d{2}-\d{2}$/.test(end) && end < today);
    });

    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    clearTimeout(timer);
    timer = setTimeout(updatePastEvents, midnight.getTime() - now.getTime() + 50);
  }

  updatePastEvents();
  window.addEventListener("focus", updatePastEvents);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") updatePastEvents();
  });
})();
