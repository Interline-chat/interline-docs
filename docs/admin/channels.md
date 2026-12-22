---
description: Connect and manage Interline channels — SMS, WhatsApp, and email — including routing to inboxes, default signatures, WhatsApp templates, and WhatsApp usage and Meta costs.
---

# Channels

Channels are the ways Interline sends and receives messages: **SMS**, **WhatsApp**, and **Email**. You manage them under **Settings → Channels**.

[Open Channels in Interline :lucide-arrow-right:](https://app.interline.chat/settings/channels){ .md-button target="_blank" rel="noopener" }

## The Channels page

The Channels page shows a card for each channel type with a quick health summary:

- **SMS** — how many active numbers you have.
- **WhatsApp** — how many active numbers you have.
- **Email** — how many active addresses you have.

Expand a card (the chevron) to see the number of **active numbers/addresses** and **total messages today**, and a link to that channel type's settings (**SMS Settings**, **WhatsApp Settings**, **Email Settings**).

## A channel's settings

Each channel type's settings page lists its numbers or addresses on the left. Click one to open its settings on the right. At the top you'll see its name — click the pencil to rename it — and whether it's **Connected**.

**Make default** sets the channel that new messages and campaigns start from. Only one channel can be the default; click **Default** to remove it. Managers and admins can change it.

The settings are split into tabs. Every channel has **General** and **Signature**; email and WhatsApp channels also have **Connection**, and WhatsApp has **Templates**.

### General

- **Inbox** — the [inbox](inboxes.md) new conversations from this channel land in.
- **Send from this channel** — when on, agents can reply and send from this number or address. Switch it off to stop sending from a channel without removing it.
- **Chat link** (WhatsApp) — a `wa.me` link customers can open to start a chat with this number. Use the copy button to grab it.
- **Delete channel** — removes the channel. Past conversations stay readable. You'll type the channel name to confirm.

### Connection

How the channel is connected, and the button to fix it if it stops working.

- **Email** — see [After connecting](email-channel.md#after-connecting) on the email page.
- **WhatsApp** — shows how the number is connected through Meta, with a **Reconnect** button if messages stop sending or arriving (sign in with the same number). Under **Meta account** you'll find the **WhatsApp Business Account** ID, with a **WhatsApp Manager** link that opens it in Meta, and the **Phone number ID** — both with a copy button, handy when Meta support asks for them. **Business profile** shows the **verified name** customers see; change it in Meta Business Manager.

SMS numbers don't have a Connection tab. A number provided by Interline shows **Provided by Interline** on its General tab — there's nothing to manage.

## Adding a number or address

Each channel type's settings page has a link at the bottom of the list: **+ Activate new SMS number**, **+ Activate new WhatsApp number**, or **+ Add new email account**. Because phone numbers and WhatsApp Business accounts need provisioning and verification with the underlying providers, **SMS and WhatsApp channels are typically set up with the Interline team**. **Email is self-serve** — see [Connecting an Email Channel](email-channel.md).

!!! note "SMS registration isn't available in the app yet"
    In the US, business SMS numbers have to be registered with the phone carriers (10DLC) before they can send. You can't do this yourself in Interline yet. The Interline team registers your number for you; just ask your Interline contact.

- **SMS** — a phone number capable of sending/receiving texts (and MMS for images).
- **WhatsApp** — a WhatsApp Business number. See [Connecting WhatsApp](whatsapp-channel.md) for the steps; outbound campaigns use **approved templates** (see [Broadcast](../broadcast/index.md)). If the Facebook sign-in window won't open on your network, see [Connecting WhatsApp: what needs to be allowed](#connecting-whatsapp-what-needs-to-be-allowed).
- **Email** — connected self-serve by signing in with the Google or Microsoft account you want to use. See [Connecting an Email Channel](email-channel.md) for the step-by-step guide.

## Connecting WhatsApp: what needs to be allowed

This is only needed when you **connect a WhatsApp channel** — not for day-to-day use.

During setup, Interline opens a Facebook sign-in in a pop-up window. Some company networks block it. If the Facebook window doesn't open, stays blank, or closes with an error, ask your IT team or web-filtering provider to allow these hostnames — in addition to the ones listed in [If you have problems loading the page](../network-requirements.md):

- `*.facebook.com`
- `*.facebook.net`
- `*.fbcdn.net`

Pop-ups must also be allowed for `app.interline.chat` in the browser (and in any pop-up blocker your company uses), because the Facebook sign-in opens in a pop-up window.

## WhatsApp templates

Outside WhatsApp's 24-hour reply window, and for campaigns, WhatsApp only lets you send **approved templates**. Open a WhatsApp number's **Templates** tab to see its templates with their **status** (for example *Approved*) and **category** (for example *Utility*). Click a template to see a preview of how it looks on the customer's phone.

- **Create new template** — write a new template and send it to Meta for review.
- **Sync templates** — pull in the latest templates and review results from Meta.
- **WhatsApp Manager** — opens your template list in Meta. In a template's preview, **View in Meta** opens that template.

## WhatsApp usage and Meta costs

WhatsApp messages are billed by Meta, and you pay Meta directly. To see what you've sent, open [**WhatsApp Settings → Usage**](https://app.interline.chat/settings/channels/whatsapp/usage){ target="_blank" rel="noopener" }, at the bottom of the numbers list.

![WhatsApp Usage: messages and Meta's estimated cost, by category and by account](../assets/media/whatsapp-usage.png){ width="830" }

- Pick **Last 7 days**, **Last 30 days**, or **Last 90 days**.
- **Messages** and **Estimated cost** add up all your WhatsApp Business Accounts.
- **By category** splits messages and cost by Meta's pricing category (for example *Service*, *Utility*, *Marketing*).
- **By account** shows each WhatsApp Business Account with its numbers, messages, and cost. **Billing & payments** opens that account's payment settings in Meta.

!!! note "An estimate, not an invoice"
    Costs are Meta's estimates. Your actual charges are on your Meta invoice.

Usage is visible to users who can see [Reports](reports.md).

## Default signature

Every channel can carry a **default signature** — a sign-off appended to outgoing messages on that channel. Set it on the channel's **Signature** tab: **Settings → Channels**, open the channel type's settings (e.g. *Email Settings*), select the number or address, and open **Signature**.

The default is used by **every agent on that channel who hasn't set a personal signature** of their own — an agent's [personal signature](../agent/signatures.md) always takes priority. Agent variables resolve to whoever is sending, so a single default like `Thanks, {{agent.first_name}} · {{org.name}}` still personalizes itself per agent.

1. Click **Add signature**.
2. Type the signature. On email channels you can format the text, add links, and [add a logo](../agent/signatures.md#email-formatting-and-logo). Click the variable buttons under the box (**Agent first name**, **Company name**, and so on) to insert dynamic values — see the [variables list](../agent/signatures.md#variables).
3. Check the **Preview** next to the box, which shows the signature with the variables filled in.
4. Click **Save signature**.

![Adding a default signature on a channel's Signature tab, with variable buttons and a live preview](../assets/media/signatures-channel-default.png){ width="800" }

A few things to know:

- **Email** signatures can have formatting and a logo. **SMS** and **WhatsApp** signatures are plain text, so keep them to one short line.
- Once a signature is saved, the **Offer in the composer** toggle controls whether it's used: when it's off, agents without a personal signature get nothing in the composer.
- **Delete** removes the default signature from the channel.
- Only **managers and admins** can change a default signature. Agents see it read-only.

In the composer, agents see an **Insert signature** checkbox with a preview of what will be appended, and can switch it off for a single message — see [Signatures](../agent/signatures.md#in-the-composer) in the Agent Guide.

## How channels relate to inboxes

Each channel sends its new conversations to the inbox set under **Inbox** on its **General** tab. An [assign automation](auto-assign.md) can hand them to a person or team. When sending a [campaign](../broadcast/index.md) or replying in the [Inbox](../agent/index.md), you choose which channel/number it goes out from.

!!! note
    If you need a new SMS or WhatsApp number connected, reach out to your Interline contact. For the steps, see [Connecting WhatsApp](whatsapp-channel.md) and [Connecting an Email Channel](email-channel.md).
