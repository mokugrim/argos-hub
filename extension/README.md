# Argos · Save page

A small extension for Chrome and other Chromium browsers. Press the feather (or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>) on any page: it takes a picture of the visible area, reads the title, link and description, and opens a small window with the "New item" form of your Argos already filled in.

## Install

1. Download this folder and keep it somewhere you will not delete.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose this folder.
4. A page opens asking where your Argos is. Paste its address.
5. Pin the feather: puzzle piece in the browser bar, then the pin next to "Argos".

You can also download it from inside Argos, with the extension button.

## Good to know

- If your Argos is on claude.ai, you need to be signed in there in the same browser. An Argos on this computer (`http://localhost:4321`) works too.
- The browser's own pages (`chrome://`, new tab, extension store) cannot be captured; the icon shows `!`.
- Chrome warns that it can "read data on all websites". It needs this because claude.ai shows your Argos inside a frame with its own address. On every other page the script looks for the Argos mark and stops.
- A capture is handed over only to the window the extension opened, and only while that window shows the address you saved. It is kept in memory for at most 10 minutes.
- To change the shortcut: `chrome://extensions/shortcuts`
