# How I use Argos

I kept losing things. A video in one app, a repository in another, a good idea in a chat with myself. Argos is where they all end up now, and most days I am not the one typing them in.

This is my setup. You can copy all of it, or only the part you need. It assumes [Argos in Claude](../README.md#install), because agents on a phone have to be able to reach it.

## The form page

Everything below depends on one page. Add `#new` to the address of your Argos:

```text
https://claude.ai/artifact/YOUR-ARGOS#new
```

<img alt="The form page: plain labels and text fields on white, with a note for AI assistants at the top" src="media/form-page.webp">

It is ugly on purpose. An agent that uses a browser can read every label, see the categories and tags I already have, and check the list of saved items before it adds one twice.

## On my phone: an agent

I use an agent that can open a browser where I am signed in to Claude. I tell it what I want in my own words, and it fills in the form.

Give your agent these instructions once, with your own address in them:

```text
I keep my links, tasks and notes in a page called Argos:
https://claude.ai/artifact/YOUR-ARGOS#new

When I ask you to save, note or remember something, open that page and use its forms.
- "Saved items" lists what is already there. Do not add the same link twice.
- Use my existing categories and tags when they fit.
- If you are not sure where something goes, set Destination to "inbox".
- After you press save, read the line that starts with OK or ERROR and tell me what it says.
```

Then it is just: "save this article for later", "add a task for Friday to answer the studio", "make a note with these three links".

## Instagram and WhatsApp: Muse

I find a lot of things in videos, and a video is hard to save usefully. So I send it to Muse and ask it to register it in Argos. I use the **free** plan.

Most of the time it picks up the links and repositories mentioned in the video, and when the video is a tutorial it writes me a summary. Not always. It depends on the video, and your experience may be different from mine, so look at what it saved before you rely on it.

```text
Watch this video and save it in my Argos: https://claude.ai/artifact/YOUR-ARGOS#new
Put the links and repositories it mentions in the text. If it is a tutorial, summarize the steps.
Set Destination to "inbox" if no category fits. Tell me the line that starts with OK or ERROR.
```

## On the web: the extension

On a computer I press the feather in the browser bar, or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>. A small window opens with the title, the link and a picture of the page already filled in. I choose a category and save.

You can download it from inside Argos, with the puzzle piece in the top right corner. The steps are in [`extension/`](../extension/).

## On the iPhone home screen

I open Argos in Safari, signed in to Claude, and add it to the home screen. See [phone.md](phone.md).

## Once a day

I open the inbox and sort what my agents left there. That takes a minute. Then I look at the fan: the open eyes are the things I saved and have not looked at yet.
