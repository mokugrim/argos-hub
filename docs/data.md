# The data format

Argos keeps four kinds of record, plus a few settings. In Claude each one is a document in the page's database. On your computer each one is a file: the field marked **text** is the body of the Markdown file, and the others are lines at the top of it.

Dates with a time are ISO 8601 in UTC. A date alone is `YYYY-MM-DD`. The `id` is also the name of the document or file. Use letters, digits, `-` and `_`.

## `items`: links and references

| Field | Type | Meaning |
|---|---|---|
| `id` | text | Same as the document |
| `box` | `"library"` or `"inbox"` | Inbox items have no category yet |
| `title`, `url` | text | At least one is needed |
| `source` | text | Where it came from, such as `YouTube` |
| `author` | text | Optional |
| `summary` | **text** | What it is about |
| `note` | text | Your comment |
| `categories`, `tags` | list of text | |
| `status` | `"seen"` or `"later"` | |
| `seen` | true or false | `false` keeps its eye open on the fan |
| `fav` | true or false | |
| `image` | text | `/_blob/…`, set by an upload |
| `links` | list of `{label, url}` | Links mentioned in it |
| `createdAt` | date and time | |

## `todos`: tasks

| Field | Type | Meaning |
|---|---|---|
| `id` | text | |
| `text` | text | The task |
| `done`, `doneAt` | true or false, date and time | |
| `due` | date | Empty if there is none |
| `notes` | **text** | Details |
| `subtasks` | list of `{id, text, done}` | |
| `itemIds`, `noteIds` | list of ids | What it is linked to |
| `createdAt` | date and time | |

## `notes`

| Field | Type | Meaning |
|---|---|---|
| `id`, `title`, `category` | text | One category at most |
| `tags` | list of text | |
| `md` | **text** | The note, in Markdown |
| `itemIds` | list of ids | The cards inside the text |
| `createdAt`, `updatedAt` | date and time | |

Inside the text, cards and tasks are markers:

```text
[[card:ID]]          a small card
[[card:ID|large]]    a large card
[[task:ID]]          a task with its checkbox
```

A task placed in a note also lists the note in its `noteIds`, and a card placed in a note is listed in the note's `itemIds`.

## `night`: Late Night Thoughts

The `id` is the date of the night. Before noon it still counts as the night before.

| Field | Type |
|---|---|
| `id` | date |
| `text` | **text** |
| `createdAt`, `updatedAt` | date and time |

## Settings

| Path | What it holds |
|---|---|
| `meta/prefs` | `name` for the greeting, pinned and hidden categories, hidden calendars |
| `visual/…`, `visuais/…` | The look. Written by the look editor. Never overwrite these when you update the app |
