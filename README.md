<img alt="Argos. You have two eyes, Argos has a hundred. A bronze mask in front of a fan of open and closed eyes." src="docs/media/hero.webp">

Argos is a personal hub that lives in your own AI account or on your own computer. It keeps links, tasks and notes in one place, lets them point at each other, and has a plain form page that any AI agent can fill in for you.

Every eye on the fan is something you saved. It stays open until you look at it.

**[Install](#install)** · **[What it does](#what-it-does)** · **[How I use it](docs/how-i-use-it.md)** · **[Try the demo](#try-it-without-installing)**

<img alt="The Argos home page in its day colors: a greeting, today's tasks, the calendar, the inbox, and the mask in the middle" src="docs/media/home-day.webp">

## Install

The installer is a skill: instructions that your AI reads and follows. Paste this into Claude or Codex:

```text
Install Argos for me from https://github.com/mokugrim/argos-hub
Follow skills/install-argos/SKILL.md in that repository.
```

It asks which kind of install you want, then does the work.

| | In Claude | On your computer |
|---|---|---|
| Where Argos lives | A private page in your claude.ai account | `http://localhost:4321` |
| Where your data lives | The page's own database | A folder of Markdown files |
| What you need | A Claude plan that can create artifacts with a database | Python 3.9 or newer |
| Opens on your phone | Yes, signed in to Claude | Only if you host it yourself |
| Agents on your phone can add things | Yes | Only if you host it yourself |
| Calendar | Yes, with the Google Calendar connector | Not yet |

A version for ChatGPT, published as a site from Codex, is planned. Today Codex installs the one for your computer.

### On your computer, by hand

```sh
git clone https://github.com/mokugrim/argos-hub
cd argos-hub
python3 local/argos.py
```

Your files go to `~/Argos`. Use `--data` to choose another folder, such as one inside an Obsidian vault. More in [docs/local.md](docs/local.md).

## What it does

### Library

Links, videos and references, each with a cover, categories, tags and a comment. Anything saved without a category waits in the inbox until you sort it.

<img alt="The library, with cards in a grid and filters on the left" src="docs/media/library.webp">

### Notes with cards and tasks inside

Place a card or a task in the middle of a sentence. The link goes both ways: the card shows which notes mention it, and ticking a task in a note ticks it everywhere. Notes are Markdown.

<img alt="A note with two large library cards inside the text" src="docs/media/note.webp">

### Tasks

Due dates, subtasks, and links to the cards and notes they came from.

<img alt="Tasks in four groups: today and overdue, upcoming, no due date, done" src="docs/media/tasks.webp">

### Late Night Thoughts

One blank page per night, for the ideas that show up after midnight.

### Day and night

At six in the evening the embers rise and become stars, and the colors change with them. The stars are real ones, around the constellation Pavo, the peacock where Hera kept the eyes of Argos.

<img alt="The home page in its night colors, with a starry sky" src="docs/media/home-night.webp">

### Your colors

Four more themes, a "surprise me" button, and an editor for fonts, glass, frames, lights and the mask itself. Everything has an undo.

<img alt="The mask in four themes: Obsidian and Silver, Wine and Copper, Lapis Lazuli, Neon Olympus" src="docs/media/themes.webp">

### Your phone

<img alt="Argos on three phones: the library, the home page by day and the home page by night" src="docs/media/phones.webp">

On an iPhone, open Argos in Safari and choose **Share > Add to Home Screen**. The steps are in [docs/phone.md](docs/phone.md).

## Let your agents fill it in

<img alt="A phone agent, Muse and the Chrome extension all send what they find to Argos, which turns it into a card" src="docs/media/agents.webp">

Add `#new` to the address of your Argos and you get a page with no design at all: labels, text fields and a button. It is written for AI agents that can use a browser. They fill in a card, a note or a task, press save and read back a line that starts with `OK` or `ERROR`.

- **An agent on your phone** opens that page and fills it in for you.
- **Muse** can do the same with a video you send it from Instagram or WhatsApp.
- **The [Chrome extension](extension/)** saves the page you are on, with a picture of it.

Prompts to copy are in [docs/how-i-use-it.md](docs/how-i-use-it.md).

## Try it without installing

The demo is the same app with made-up data. Nothing you do in it is saved.

```sh
python3 scripts/build_demo.py
python3 -m http.server 8000 -d build/demo
```

Then open `http://localhost:8000`.

## Your data

- **In Claude**, the page is private to you and so is its database. Argos has no server of its own and no analytics.
- **On your computer**, everything is in one folder: a Markdown file per item, task, note and night.
- The page loads its fonts from Google Fonts and four libraries from jsDelivr, so it needs an internet connection.

The format of each record is in [docs/data.md](docs/data.md).

## What is in this repository

| Folder | What it holds |
|---|---|
| [`app/`](app/) | Argos itself. Plain HTML, CSS and JavaScript, with no build step |
| [`local/`](local/) | The small server that runs it on your computer |
| [`extension/`](extension/) | The extension for Chrome and other Chromium browsers |
| [`skills/install-argos/`](skills/install-argos/) | The installer that your AI follows |
| [`demo/`](demo/) | Made-up data for the demo |
| [`docs/`](docs/) | Guides and the data format |

Argos was first written in Portuguese, so some names inside the code are Portuguese. The comments are in English.

## License

The code is under the [MIT license](LICENSE). The art, the fonts, the libraries and the star data are listed in [CREDITS.md](CREDITS.md).
