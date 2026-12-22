---
description: Set up the Interline AI Assistant — describe your business, set tone and language, add a knowledge base, track AI credit usage, and let agents draft and refine replies with AI.
---

# AI Assistant

The AI Assistant helps agents write replies faster. It can **suggest a reply** to the customer's latest message, **write a draft** from a short description, and **refine** what an agent has typed. An agent always reviews and sends the message — the assistant never sends anything by itself.

Set it up in **Settings → AI Assistant**. The page has three tabs: **General**, **Knowledge base**, and **Usage**.

## General

![AI Assistant settings: About your business, Instructions, Tone, and Language](../assets/media/ai-assistant-general.png){ width="660" }

| Setting | What to put there |
|---------|-------------------|
| **About your business** | What your business does, in a few sentences, so drafts have the right context. Up to 1,000 characters. |
| **Instructions** | Rules every draft should follow, such as how to greet customers, how to sign off, or words to avoid. Up to 2,000 characters. |
| **Tone** | **Professional** (the default), **Friendly**, **Casual**, **Formal**, or **Empathetic**. |
| **Language** | **Match the contact's language**, or **Always reply in a fixed language** that you choose. |

Click **Save changes** when you're done.

### Features

![The Features section with the Suggest response and Use knowledge base toggles](../assets/media/ai-assistant-features.png){ width="703" }

- **Suggest response** — adds a **Suggest response** button to the composer that drafts a reply to the customer's latest message.
- **Use knowledge base** — drafts draw on your knowledge base. When the knowledge base has no answer, the draft says the team will check, instead of guessing.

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
| Each AI step in a workflow | 3 |
| Refining text, and voice note transcription | Free |

!!! warning "When credits run out"
    A notice appears on the Usage tab once your organization has used **80%** of the period's credits. At **100%**, AI drafting and workflow AI steps pause until the credits renew. Workflows keep running on their fallback paths. Agents who try an AI action see a message in the AI box saying the credits are used up.

## How agents use it

Once it's set up, agents get AI tools in the reply composer: **Suggest response**, write a draft from a description, and refine a draft (fix spelling, grammar, or tone). See [Writing with AI](../agent/reading-and-replying.md#writing-with-ai).

AI writing is also available when composing a [Broadcast](../broadcast/index.md) message.
