// Runs on every page, but only acts inside Argos (its page has <meta name="dn-hub">).
// The background script checks the address again before it hands anything over.
(() => {
  if (!document.querySelector('meta[name="dn-hub"]')) return;

  const sent = new Set();

  async function deliver() {
    let capture = null;
    try {
      capture = await chrome.runtime.sendMessage({ type: "dn-get" });
    } catch (e) {
      return;
    }
    if (!capture || sent.has(capture.id)) return;
    sent.add(capture.id);
    window.postMessage(capture, "*");
  }

  window.addEventListener("message", (e) => {
    if (e.source === window && e.data && e.data.type === "dn-capture-ack") {
      chrome.runtime.sendMessage({ type: "dn-done", id: e.data.id }).catch(() => {});
    }
    if (e.source === window && e.data && e.data.type === "dn-close") {
      chrome.runtime.sendMessage({ type: "dn-close" }).catch(() => {});
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === "dn-deliver") deliver();
  });

  deliver();
})();
