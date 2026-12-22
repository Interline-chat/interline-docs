---
description: Reply to clients in Interline — the reply editor, send options, WhatsApp's 24-hour rule, voice notes, email reply and forward, AI drafting, canned replies, attachments, and delivery status.
---

# Reading & Replying

This is the core of inbox work: open a conversation, read the history, and send a reply. This guide covers the reply editor and the tools that make replying faster.

## Opening a conversation

Click any conversation in the list to open it in the detail panel on the right. You'll see the full message history with the contact — every message in and out, in order, with timestamps. The most recent message is at the bottom, and the reply editor sits below it.

The channel of each conversation is shown by its icon (email, SMS, or WhatsApp), so you always know how your reply will be delivered.

Two useful tools at the top of a conversation:

- **Find in conversation** — the magnifying glass searches the messages in this conversation.
- **⋯ → Copy link** — copies a link to the conversation, so you can send it to a teammate.

System entries such as *Conversation assigned* and *Closed* show between the messages. Click the **activity** button at the top to hide or show them.

## The reply editor

Type your reply in the editor at the bottom of the conversation, then send.

For **email** conversations the editor is a **rich text editor** — you can format with bold, italics, lists, and links, just like composing a normal email.

For **WhatsApp**, you can use bold, italic, and strikethrough, and customers see the formatting. **SMS** is plain text. Interline shows the editor that fits the channel you're replying on.

If a [signature](signatures.md) is set up for the channel, the editor shows it below your draft with an **Insert signature** checkbox — it's appended when you send, and you can untick it for a single message.

!!! tip "Saving a contact's name"
    The first time you reply to a new sender, Interline prompts you to **save their name to your contacts**. Do it — next time the conversation shows a name instead of a raw phone number or email address, which makes the whole inbox easier to scan. See [Contacts](contacts.md).

## Replying to email

At the bottom of an email conversation, choose:

- **Reply** — opens the editor to answer the sender.
- **Forward** — sends the email on to someone else. Enter who it goes to, and change the subject if you want.
- **Internal note** — leaves a note only your team can see.

## WhatsApp: when replies are closed

WhatsApp lets a business reply freely for **24 hours** after the customer's last message. After that, the reply box shows **Replies closed … templates only until they write back**.

![The reply box when WhatsApp replies are closed, with the Choose template button](../assets/media/composer-whatsapp-closed.png){ width="450" }

To reach them anyway, click **Choose template**, pick an approved [WhatsApp template](../admin/channels.md#whatsapp-templates), fill in its variables, and click **Send template**. As soon as the customer writes back, you can type normally again.

New WhatsApp conversations also have to start with a template. This is WhatsApp's rule, not an Interline setting.

## Voice notes

**Send one:** in a WhatsApp conversation, click the **microphone** in the reply box and start talking. You can pause, listen back, or discard it before you click **Send**. A voice note can be up to 10 minutes long. If you don't see the microphone, your admin may have turned off **Send voice notes** in [Company Settings](../admin/company-settings.md#audio), or your browser doesn't support recording.

**Listen to one:** press play on the message. Click the speed button to play it faster. If your admin has turned on transcription, the text shows under the voice note, and you can search for it.

## When a customer edits or deletes a WhatsApp message

- **Edited** — the message updates and shows an **Edited** label. Hover over it to see when it changed and, if available, the original text.
- **Deleted** — the message gets a red **Deleted by contact** label with the time.

## Send, Send and close, Send later

The **Send** button has a small arrow next to it. Click the arrow for the other ways to send:

![The send menu with Send, Send and close, Send later, and Discard](../assets/media/composer-send-menu.png){ width="295" }

- **Send** — sends the reply and leaves the conversation open.
- **Send and close** — sends the reply and closes the conversation in one step. Use it when your reply finishes the job.
- **Send later** — schedules the reply. Pick a **date** and **time**, then click **Schedule**.
- **Discard** — clears your draft.

### Scheduled messages

A scheduled message appears in the conversation marked **Scheduled for** with its date and time. Until it goes out, open the menu on it to:

- **Edit** — change the text, date, or time.
- **Send now** — send it immediately instead of waiting.
- **Cancel** — cancel the send. The message is not sent.

### Your send preferences

Click your **name** (top right) → **View profile** → [**Preferences**](https://app.interline.chat/profile/preferences){ target="_blank" rel="noopener" } to set how sending works for you:

![The Preferences page with Default send button and Send shortcut](../assets/media/preferences-send.png){ width="658" }

- **Default send button** — whether the main button is **Send** or **Send and close**. The other action stays in the menu next to it. *Organization default* follows what your admin set for the workspace.
- **Send shortcut** — the key that sends a reply: **Enter**, or **Ctrl + Enter** (**⌘ + Enter** on a Mac). With **Enter**, press **Shift + Enter** to start a new line. The shortcut isn't used on mobile.

If the page says **Your organization manages these settings**, your admin has turned off **Members can change these** in [Company Settings](../admin/company-settings.md#composer), and everyone uses the organization's values.

## Writing with AI

If your admin has set up the [AI Assistant](../admin/ai-assistant.md), the composer has AI tools next to the canned-reply button.

![The AI prompt box in the composer: describe the reply you want, then Generate](../assets/media/composer-ai-generate.png){ width="445" }

- **Suggest response** — drafts a reply to the customer's latest message, based on the conversation and, if enabled, your knowledge base. If you already have a draft, Interline asks before replacing it.
- **Write from a description** — click the **wand** icon while the editor is empty, describe the reply you want (for example *apologize for the late shipment and offer a 10% discount*), and click **Generate**.
- **Refine draft** — click the **wand** icon when you've already typed something to **Fix spelling**, **Fix grammar**, **Fix tone**, or **Fix all**. Click **Undo** if you prefer your original.

Nothing is sent automatically — the text lands in the editor for you to review, edit, and send.

!!! note "AI credits"
    Suggesting and writing replies use your organization's AI credits; refining a draft is free. If the credits are used up, the AI box says so and AI drafting pauses until they renew — ask your admin, who can check usage under [AI Assistant → Usage](../admin/ai-assistant.md#usage).

## Canned replies

Canned replies (you may know them as **snippets**, **templates**, **saved replies**, or **quick replies**) are pre-written messages you can drop into the editor instead of typing the same thing over and over — things like “Thanks, we've received your order and will confirm shortly.”

To use one, type **/** at the start of your reply or after a space, then type a word from its name and press **Enter**. Or click the **Canned replies** button in the toolbar and choose from the list. The reply goes into the editor, where you can edit it before sending.

Canned replies can include variables, such as the contact's first name, that fill in automatically so the reply still reads as personal. Your admin manages the shared library of canned replies; see [Canned Replies](../admin/canned-messages.md).

!!! note "Not the same as WhatsApp templates"
    If WhatsApp shows that replies are closed, a canned reply can't be sent. Use an approved [WhatsApp template](../admin/channels.md#whatsapp-templates) instead.

![Inserting a canned reply into the editor from the canned-reply picker](../assets/media/inbox-canned-reply.gif){ width="760" }

## Attachments

You can attach files to your replies — images, PDFs, and other documents.

Click the **paperclip** and choose a file from your device. You can send:

- **Images** (JPG, PNG, GIF, WebP), **video** (MP4, MOV), and **audio**
- **PDF**, **Word**, **Excel**, and **PowerPoint** files
- **Text** and **CSV** files

!!! note "Channel limits"
    Files can be up to **10 MB**, or **1 MB** on SMS. Interline shrinks larger images for SMS when it can. If a file can't be sent on a channel, Interline tells you.

## Delivery status

After you send, Interline shows the message's delivery state so you know it went through. A **delivered checkmark** appears on a message once the channel confirms it reached the recipient. If a message fails, it shows a red warning icon. Hover over it to see the reason, then fix it or try a different channel.

## Awaiting response

Conversations where the **client** sent the last message — meaning the ball is in your court — are marked as **awaiting response**. This makes it easy to see at a glance which conversations still need a reply from your team versus which are waiting on the client. More on this in [Organizing Conversations](organizing.md).

Next: [Organizing Conversations](organizing.md).
