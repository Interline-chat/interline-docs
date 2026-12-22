---
description: Set up the Interline AI Assistant — describe your business, set tone and language, add a knowledge base, track AI credit usage, use AI in automations, and let agents draft and refine replies with AI.
---

# AI Assistant

The AI Assistant helps agents write replies faster. It can **suggest a reply** to the customer's latest message, **write a draft** from a short description, and **refine** what an agent has typed. An agent always reviews and sends the message — the assistant never sends anything by itself.

[Open AI Assistant settings in Interline :lucide-arrow-right:](https://app.interline.chat/settings/ai){ .md-button target="_blank" rel="noopener" }

Set it up in **Settings → AI Assistant**. The page has four tabs: **General**, **Knowledge base**, **Usage**, and **Automations** (Beta).

## General

![AI Assistant settings: Set up with AI, About your business, and Instructions](../assets/media/ai-assistant-general.png){ width="660" }

| Setting | What to put there |
|---------|-------------------|
| **About your business** | What your business does, in a few sentences, so drafts have the right context. Up to 1,000 characters. |
| **Instructions** | Rules every draft should follow, such as how to greet customers, how to sign off, or words to avoid. Up to 2,000 characters. |
| **Tone** | **Professional** (the default), **Friendly**, **Casual**, **Formal**, or **Empathetic**. |
| **Language** | **Match the contact's language**, or **Always reply in a fixed language** that you choose. |

Click **Save changes** when you're done.

### Set up with AI

Don't want to start from a blank page? Two buttons at the top draft these settings for you:

- **Fill out from my website** — enter your website, a short description, or both. You can also add the website to your knowledge base.
- **Review my conversations** — reads your recent conversations, shows what customers ask most, and suggests instructions and knowledge base entries based on how your team already replies. Card numbers, emails, and phone numbers are masked before anything is sent to the AI provider.

Nothing changes until you apply a suggestion.

### Features

![The Features section with the Suggest response and Use knowledge base toggles](../assets/media/ai-assistant-features.png){ width="703" }

- **Suggest response** — adds a **Suggest response** button to the composer that drafts a reply to the customer's latest message.
- **Use knowledge base** — drafts draw on your knowledge base. When the knowledge base has no answer, the draft says the team will check, instead of guessing.
- **Ask AI about a contact** (Beta) — agents can ask questions about a contact and get an answer from its history. It only reads conversations that agent can open, including internal comments. Answers can be wrong, so agents should check the sources.

!!! note "What is sent to the AI provider"
    When a reply is generated, the conversation history, these settings, and matching knowledge base content are sent to the AI provider.

## Knowledge base

The knowledge base is the content the assistant can draw on: your policies, FAQs, price lists, product details.

![The Knowledge base tab listing sources with their status, size, and last update](../assets/media/ai-assistant-knowledge-base.png){ width="660" }

Click **Add** and choose a source type:

| Source | Use it for |
|--------|------------|
| **Text** | Paste policies, FAQs, or product details directly. |
| **Web page** | Enter the address of a public page. Choose **Just this page**, or **Whole site (up to 100 pages)** to also follow the pages under that address on the same site. |
| **File** | Upload a `.txt`, `.md`, `.csv`, `.pdf`, or `.docx` file, up to 10 MB. |

Each source shows a **status** — it's usable once it reads **Ready** — plus its size and when it was last updated. The bar at the top shows how much of your allowance is used (characters and number of sources).

### Whole sites

A whole site shows as one row with a page count, for example *27 of 30 ready*. Click the arrow on the row to see each page and its status. Interline respects the site's `robots.txt` and re-crawls the site automatically, no more often than every 7 days. If a site blocks the crawler, the row says why in red.

Use the **⋯** menu on a source to:

- **Refresh** a web page, or **Re-crawl** a whole site, to pick up changes. The old pages keep being used until the re-crawl finishes.
- **Delete** a source you no longer want the assistant to use.

If the knowledge base is full, new pages show **Base full**. Delete sources you don't need to make room.

!!! tip "Turn it on"
    Adding sources isn't enough by itself — switch on **Use knowledge base** in the **General** tab so replies are grounded in them.

## Usage

AI features run on **AI credits**. The **Usage** tab shows how many your organization has used in the current period. It's visible to managers and admins.

![The Usage tab: AI credits used and remaining, the renewal date, and usage by feature](../assets/media/ai-assistant-usage.png){ width="670" }

- **AI credits** — credits used out of your total, how many remain, and the date they renew. Any bonus credits added this period are shown under the bar.
- **Usage by feature** — where the credits went, for example *Suggest reply*, *Generate reply*, *Broadcast message*, or *Audience filters*.

What uses credits:

| Action | Credits |
|--------|---------|
| Generating or suggesting a reply | 1 |
| Writing a new conversation message or a broadcast message with AI | 1 |
| Building audience filters with AI | 1 |
| Each AI step in an automation | 3 |
| Asking AI about a contact, per question | 5 |
| Filling out settings from your website | 5 |
| Drafting an automation with **Build with AI** | 5 |
| Reviewing your conversations | 10 |
| Refining text, and voice note transcription | Free |

!!! warning "When credits run out"
    A notice appears on the Usage tab once your organization has used **80%** of the period's credits. At **100%**, AI drafting and AI steps in automations pause until the credits renew. Automations keep running on their fallback paths. Agents who try an AI action see a message in the AI box saying the credits are used up.

## Automations

AI steps in a [custom flow](custom-flows.md#ask-ai) read a customer's message and decide which path the automation takes. Set them up on the **Automations** tab.

![The Automations tab: the Use AI in automations switch, spending limits, and intents](../assets/media/ai-assistant-automations.png){ width="700" }

- **Use AI in automations** — turns AI steps on or off for your organization. Only an admin can change it. While it's off, AI steps take their fallback path.
- **Spending limits** — a daily and a monthly limit. Once one is reached, AI steps stop for the rest of that period and automations take their default path. Contact support to raise them.

!!! note "What is sent to the AI provider"
    The last few messages of that conversation, your business name and description, and your intents or question. Other conversations, internal notes, and contact details aren't sent. Card numbers, emails, and phone numbers that Interline detects are masked first.

### Intents

An intent is one thing a customer may want, such as *Order status*. The **Classify intent** step picks the one that fits.

1. Click **New intent**.
2. Enter a **Name**. The **Key** fills in by itself and can't be changed later.
3. Describe **What the customer wants** in plain words, for example *Customer asks where an existing order is, or when it will be ready*.
4. Add a few **Examples**, and under **Not this**, messages that look similar but mean something else.
5. Click **Create intent**.

You can have up to 30 active intents. Changing one affects every automation that uses it. To remove one, archive it; you can restore it later with **Show archived**. An intent used by an automation that's on can't be archived.

## How agents use it

Once it's set up, agents get AI tools in the reply composer: **Suggest response**, write a draft from a description, and refine a draft (fix spelling, grammar, or tone). See [Writing with AI](../agent/reading-and-replying.md#writing-with-ai).

AI writing is also available when composing a [Broadcast](../broadcast/index.md) message.
