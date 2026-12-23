import { parseHub } from "./address.js";

const url = document.getElementById("url");
const msg = document.getElementById("msg");

const { hubUrl } = await chrome.storage.sync.get("hubUrl");
if (hubUrl) url.value = hubUrl;

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const hub = parseHub(url.value);
  if (!hub) {
    msg.textContent = "That does not look like an Argos address. It starts with https://claude.ai/artifact/ or http://localhost";
    return;
  }
  await chrome.storage.sync.set({ hubUrl: hub.base });
  url.value = hub.base;
  msg.textContent = "Saved. Press the feather icon, or Alt+Shift+S, on any page to keep it.";
});
