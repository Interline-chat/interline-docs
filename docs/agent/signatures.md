---
description: Set up your personal message signature in Interline — per-channel signatures, dynamic variables like your name and company details, and how signatures work in the composer.
---

# Signatures

A signature is a short sign-off that Interline adds to your outgoing messages — your name, your company, maybe a phone number or website. Set it once and it's appended automatically when you send, so every reply goes out consistent and professional.

[Open your signatures in Interline :lucide-arrow-right:](https://app.interline.chat/profile/signatures){ .md-button target="_blank" rel="noopener" }

Signatures come in two levels:

- **Your personal signature** — set by you, for you, under your profile. This page covers it.
- **A channel's default signature** — set by an admin on a channel, and used by every agent on that channel who hasn't set a personal signature of their own. See [Default signature](../admin/channels.md#default-signature) in the Admin Guide.

If you have a personal signature on a channel, it **replaces that channel's default**.

## Setting your personal signature

Click your name (top right) → **View profile** → **Signatures**.

1. Pick the **Channel**. Signatures are per channel, so you can sign emails one way and texts another — a fuller signature on email, a short one on SMS.
2. Click **Add signature**.
3. Type your signature. On email channels you can also [format it and add a logo](#email-formatting-and-logo). Click the variable buttons under the box (**Agent first name**, **Company name**, and so on) to drop in dynamic values (see [Variables](#variables) below).
4. The **Preview** next to the box shows exactly how it will read, with the variables filled in.
5. Click **Save signature**, then repeat for any other channels you send from.

![Adding a personal signature: channel, signature box with variable buttons, and a live preview](../assets/media/signatures-personal.png){ width="772" }

!!! note "Turning it off"
    Once your signature is saved, an **Offer in the composer** toggle appears above it. Switch it off and the channel's default signature is used instead — if the admin has set one. **Delete** removes your signature for that channel.

## Email: formatting and logo

On **email** channels the signature box has a formatting toolbar for things like bold, lists, and links.

To add a logo, click **Add logo** and choose a **PNG or JPEG up to 1 MB**. Then you can:

- Fill in the **Alternative text**, which shows if the image doesn't load.
- Drag **Width** to resize it, up to 320 px.
- Swap it with **Replace logo**, or remove it with the trash icon.

**SMS** and **WhatsApp** signatures are plain text.

## Variables

Signatures can include **variables**: placeholders that fill in automatically when the message is sent. Insert them with the variable buttons under the signature box, or type them directly.

![The signature editor: variable buttons under the box and a live preview](../assets/media/signatures-channel-default.png){ width="800" }

| Variable | Fills in with |
| --- | --- |
| `{{agent.first_name}}` | Your first name |
| `{{agent.last_name}}` | Your last name |
| `{{agent.full_name}}` | Your full name |
| `{{agent.email}}` | Your email address |
| `{{org.name}}` | Company name |
| `{{org.phone}}` | Company phone |
| `{{org.email}}` | Company email |
| `{{org.website}}` | Company website |
| `{{org.address}}` | Company address |
| `{{org.city}}` | Company city |
| `{{org.state}}` | Company state or region |
| `{{org.country}}` | Company country |

Company values come from your [Company Settings](../admin/company-settings.md), so a signature like `Thanks, {{agent.first_name}} · {{org.name}}` stays correct even if details change later.

## In the composer

When a signature applies to the conversation's channel, the reply editor shows an **Insert signature** checkbox with a preview of the signature underneath. It's checked by default — the signature is appended to your message when you hit send.

Sending something quick where a sign-off would feel out of place? **Uncheck it for that one message.** Your saved signature isn't affected.

![The Insert signature checkbox and preview in the reply editor](../assets/media/signatures-composer.png){ width="760" }

!!! tip "Keep SMS signatures short"
    SMS messages are plain text and every character counts, so keep your SMS signature to a short single line — `Thanks, {{agent.first_name}} · {{org.name}}` does the job better than a four-line block.
