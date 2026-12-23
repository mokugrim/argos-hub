# Argos on your computer

```sh
python3 local/argos.py
```

It opens `http://localhost:4321` and keeps running until you press <kbd>Ctrl</kbd>+<kbd>C</kbd>. It needs Python 3.9 or newer and nothing else. On Windows, use `py local\argos.py`.

| Option | What it does |
|---|---|
| `--data FOLDER` | Where your files live. The default is `~/Argos` |
| `--port NUMBER` | Another port, if 4321 is taken |
| `--no-browser` | Do not open the page |
| `--host ADDRESS` | Which network address to listen on. Read [the last section](#from-other-devices) first |

## Your files

```text
Argos/
├── items/     one .md per saved link
├── todos/     one .md per task
├── notes/     one .md per note
├── night/     one .md per night
├── images/    covers
├── visual/    the look you chose
├── visuais/   looks you saved with a name
└── meta/      your name, pinned categories
```

You can edit the Markdown files in any editor. Argos notices within a couple of seconds. The fields are explained in [data.md](data.md).

To back up, copy the folder. To move to another computer, copy it there and point `--data` at it.

## What is different from Argos in Claude

- There is no calendar yet.
- Agents on your phone cannot reach it, because it only exists on your computer. An agent that runs on the computer can use `http://localhost:4321/#new`, or write the files directly.
- The [extension](../extension/) works. Give it `http://localhost:4321/`.

## From other devices

By default nobody but you can open it. To reach it from your phone or to host it online, you have to set that up yourself, and you have to protect it: whoever opens the page can read and change everything.

`--host 0.0.0.0` refuses to start until there is a password of at least 12 characters:

```sh
ARGOS_PASSWORD="a long password of your own" python3 local/argos.py --host 0.0.0.0
```

The user name can be anything. The password travels unencrypted over plain `http`, so do this only on a network you trust. To open it from anywhere, put it behind something that adds HTTPS, or use a private network such as Tailscale. Do not forward a port on your router straight to it.
