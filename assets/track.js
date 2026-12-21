// Placeholder untuk Meta Pixel milik tim iklan.
// Begitu base code Pixel terpasang di halaman, event di sini otomatis
// ikut ke fbq (pemetaan event dijelaskan di README, Bagian 2 tugas).
window.dataLayer = window.dataLayer || [];
window.track = function (event, params = {}) {
  window.dataLayer.push({ event, ...params });
  if (typeof window.fbq === "function") window.fbq("track", event, params);
};
window.track("PageView", { page: document.title });
