---
name: install-argos
description: Installs or updates Argos, a personal hub for links, tasks and notes. Use when the person asks to install, set up, update or move Argos, in Claude as a private artifact or on their own computer with a folder as the database.
---

# Install Argos

You are setting up Argos for one person. They may not be a programmer: use plain words, do the work yourself, and ask only what is listed here.

Work from a copy of this repository. If you do not have one, clone or download it first. Everything below is relative to its root.

## 1. Choose where it goes

Find out what you can do here, then ask **one** question with your recommendation first:

- **In Claude (automatic).** Offer it if you can create a claude.ai artifact from files and declare a database for it. Recommend it: it works on the phone, and agents can add things to it.
- **On this computer (guided).** Offer it if you can run commands on the person's own computer. The data is a folder of Markdown files. A cloud sandbox is not their computer, so in one, give them the commands from `docs/local.md` to run.

If you are running in Codex or ChatGPT, install on the computer. Publishing Argos as a ChatGPT site is not ready yet, so do not attempt it.

In the same message, ask what name the greeting should use. They can leave it empty.

## 2a. In Claude

1. **Check for an existing Argos.** List their artifacts. If there is one, ask whether they want to update it (section 4) or have a second one. Never write over an artifact without a yes.
2. **Create the artifact** from every file under `app/`, keeping the folders. For example `app/img/leque.webp` is served as `img/leque.webp`. Title: `Argos`. Leave it private. Do not edit, bundle or minify the files, and do not paste them through the conversation if you can send them from disk.
3. **Declare what the page uses**, exactly this:

   ```json
   {
     "assets": {},
     "db": { "rules": [{ "path": "", "read": "owner", "write": "owner" }] },
     "desktop": {},
     "downloads": {},
     "motion": {},
     "user": {}
   }
   ```

   The database rule matters: it keeps the data readable by its owner only.
4. **Calendar, only if they want it.** If they have the Google Calendar connector, offer to show it on the home page. With a yes, add this to the declaration. Argos only reads:

   ```json
   "mcp": { "servers": [{ "server": "Google Calendar", "tools": ["list_calendars", "list_events"] }] }
   ```
5. **Add the welcome content** from `welcome.json`, beside this file, only if the database is empty. Put the name they chose in `meta/prefs` and the current time where it says `NOW`.
6. **Check it.** Read `notes` back from the database and confirm that the welcome note is there. Then ask them to open the page and tell you if the greeting shows their name.

## 2b. On this computer

1. Check that Python 3.9 or newer is installed (`python3 --version`, or `py --version` on Windows). If it is not, tell them where to get it: https://www.python.org/downloads/
2. Put this repository in a folder they will keep, such as `~/argos-hub`. Ask where the data should live and suggest `~/Argos`. If they use Obsidian, a folder inside their vault works.
3. If the data folder is empty, add the content of `welcome.json`. Write it through the server once it is running: `PUT http://localhost:4321/_db/<path>` with the header `X-Argos: 1` and the record as the JSON body.
4. Start it with `python3 local/argos.py --data <folder>`, and confirm that `http://localhost:4321/` answers.
5. Offer to make it start with the computer, using what their system has for that. Do it only with a yes, and tell them how to undo it.
6. Hosting it online or opening it on a phone is up to them. If they ask, read them the last section of `docs/local.md` first. Never expose it without a password.

## 3. Set up the ways in

Give them the address of their form page: the address of their Argos followed by `#new`. Then offer these, one line each, and help with the ones they pick:

- **Phone home screen:** `docs/phone.md`.
- **Agents on the phone and Muse:** the prompts in `docs/how-i-use-it.md`. Give them the text with their own address already in it.
- **Chrome extension:** they download it inside Argos, with the puzzle piece in the top right corner. The steps show up there. When it asks, they paste the address of their Argos.

Agents on a phone only reach an Argos in Claude. Say so if theirs is on the computer.

Finish with the address, what was installed, and anything you could not check.

## 4. Update

The data is separate from the app, so an update replaces files and touches nothing else.

- **In Claude:** read the artifact's current version and declaration. Republish the files from `app/` over the same artifact, with that version as the base. Keep its declaration as it is unless the new version needs more, and tell them what it adds. Do **not** write to the database. In particular, never touch `visual/` and `visuais/`: they hold the look the person chose.
- **On the computer:** update this repository (`git pull`) and restart `local/argos.py` with the same `--data`.

If they changed files in `app/` themselves, show them what would be lost before you replace anything.

## Rules

- Their Argos and its data are private. Do not share it, make it public or copy its contents anywhere else.
- Do not invent items, tasks or notes. `welcome.json` is the only starter content.
- If a step fails, say which one and what it said. Do not report it as done.
