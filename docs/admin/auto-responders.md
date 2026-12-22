---
description: Set up an Interline auto-reply — answer incoming messages automatically when you're closed, all the time, or with different replies for open and closed hours.
---

# Auto-Reply

An auto-reply answers incoming messages for you, so customers know their message arrived. It's most often used when you're closed. The conversation still lands in your inbox for a real reply later.

[Open a new auto-reply in Interline :lucide-arrow-right:](https://app.interline.chat/automation/create/auto-reply){ .md-button target="_blank" rel="noopener" }

![An after-hours auto-reply with its own business hours and a live preview](../assets/media/auto-reply.png){ width="820" }

## Set it up

1. Go to **Automation → New automation → Auto-reply**.
2. Under **When should we reply?** choose:
    - **Only when we're closed** — replies outside business hours.
    - **Always** — replies at any time.
    - **One reply when open, another when closed** — you write two replies, and the right one goes out.
3. Check the **Business hours**. It follows your [company hours](company-settings.md#business-hours). To use other hours for this automation only, click **Use different hours for this**.
4. Write the **Reply**. For email you can also set a **Subject**.
5. Optionally, under **Also**, **Tag the contact** or **Add to audience**.
6. Choose the **Channels**, or leave **All channels** ticked.
7. Click **Turn on**, or **Save as off** to finish later.

!!! warning "Set your business hours first"
    If company hours aren't set up and you haven't set separate hours, Interline never counts you as closed, so a "closed" reply won't go out.

## Use the customer's name

Click **Insert variable** to add details like the contact's first name. Add a fallback after a `|` for contacts with no name saved:

`Hi {{firstName|there}}, thanks for your message!`

A contact named Maria gets "Hi Maria". Someone with no name gets "Hi there".

## How often it replies

By default, it replies only to the message that opens a conversation, so a customer who sends five messages gets one reply. To change that, open **More options** and set **How often: reply to** to **every message**.

If you do, also set **Don't repeat within** so customers don't get the same reply over and over. The other settings there are covered in [More options](automation.md#more-options).

!!! tip "Keep it short and useful"
    Say that you got the message, when they can expect an answer, and what to do if it's urgent.

Related: [Keyword Reply](../keywords/index.md) answers based on the word a customer sends, not the time.
