// Argos · Save page
// When the icon is pressed (or Alt+Shift+S): takes a picture of the visible part of
// the tab, reads the title, link and description, and opens a small window with only
// the "New item" form of the person's Argos, already filled in.
import { parseHub, isHub } from "./address.js";

const MAX_AGE = 10 * 60 * 1000; // a capture is valid for 10 minutes
const WIN_W = 500, WIN_H = 820;

async function getHub() {
  const { hubUrl } = await chrome.storage.sync.get("hubUrl");
  return parseHub(hubUrl);
}

function badge(text, color) {
  chrome.action.setBadgeBackgroundColor({ color: color || "#ff7a1f" });
  chrome.action.setBadgeText({ text });
  setTimeout(() => chrome.action.setBadgeText({ text: "" }), 2500);
}

// The window is still being created while its page loads, so readers wait for it.
let opening = null;

async function popupWindowId() {
  if (opening) await opening.catch(() => {});
  const { popupId } = await chrome.storage.session.get("popupId");
  if (!popupId) return null;
  try {
    await chrome.windows.get(popupId);
    return popupId;
  } catch (e) {
    return null;
  }
}

// A capture is only handed to the window this extension opened, and only while that
// window is showing the person's own Argos. No other page can ask for it.
async function fromHubWindow(sender) {
  if (!sender.tab) return false;
  const [hub, popup] = await Promise.all([getHub(), popupWindowId()]);
  return popup !== null && sender.tab.windowId === popup && isHub(hub, sender.tab.url);
}

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === "install" && !(await getHub())) chrome.runtime.openOptionsPage();
});

chrome.action.onClicked.addListener(async (tab) => {
  const hub = await getHub();
  if (!hub) {
    chrome.runtime.openOptionsPage();
    return;
  }
  if (!tab || !/^https?:\/\//.test(tab.url || "")) {
    badge("!", "#ff5d5d"); // the browser's own pages cannot be captured
    return;
  }
  if (isHub(hub, tab.url)) return;

  let image = "";
  try {
    image = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "jpeg", quality: 82 });
  } catch (e) {
    console.warn("Screen not captured:", e);
  }

  let description = "";
  try {
    const [res] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () =>
        (document.querySelector('meta[name="description"]') ||
          document.querySelector('meta[property="og:description"]'))?.content || ""
    });
    description = (res && res.result) || "";
  } catch (e) {
    /* some pages do not allow reading; carry on without a description */
  }

  await chrome.storage.session.set({
    pending: {
      type: "dn-capture",
      id: crypto.randomUUID(),
      title: tab.title || "",
      url: tab.url,
      description,
      image,
      at: Date.now()
    }
  });

  // Reuse the small window if it is still open
  const existing = await popupWindowId();
  if (existing) {
    await chrome.windows.update(existing, { focused: true });
    const [t] = await chrome.tabs.query({ windowId: existing });
    if (t) chrome.tabs.sendMessage(t.id, { type: "dn-deliver" }).catch(() => {});
    badge("✓");
    return;
  }

  // Open the small window against the right side of the current one
  let left, top;
  try {
    const w = await chrome.windows.get(tab.windowId);
    left = Math.max(0, (w.left || 0) + (w.width || WIN_W) - WIN_W - 24);
    top = Math.max(0, (w.top || 0) + 72);
  } catch (e) {}
  opening = chrome.windows
    .create({ url: hub.base + "#capture", type: "popup", width: WIN_W, height: WIN_H, left, top, focused: true })
    .then((win) => chrome.storage.session.set({ popupId: win.id }));
  try {
    await opening;
    badge("✓");
  } finally {
    opening = null;
  }
});

chrome.windows.onRemoved.addListener(async (id) => {
  const { popupId } = await chrome.storage.session.get("popupId");
  if (popupId === id) chrome.storage.session.remove(["popupId", "pending"]);
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !["dn-get", "dn-done", "dn-close"].includes(msg.type)) return;
  (async () => {
    if (!(await fromHubWindow(sender))) return null;
    if (msg.type === "dn-close") {
      chrome.windows.remove(sender.tab.windowId).catch(() => {});
      return null;
    }
    const { pending } = await chrome.storage.session.get("pending");
    if (msg.type === "dn-done") {
      if (pending && pending.id === msg.id) await chrome.storage.session.remove("pending");
      return null;
    }
    return pending && Date.now() - pending.at < MAX_AGE ? pending : null;
  })().then(sendResponse, () => sendResponse(null));
  return true;
});
