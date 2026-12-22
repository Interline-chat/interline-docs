---
description: Set up an Interline keyword reply — answer words like HOURS or MENU automatically, tag contacts, and add them to an audience.
---

# Keyword Reply

A keyword reply answers when a customer sends a specific word. They text `HOURS` and get your opening times, or text `JOIN` and get added to an audience. It's a type of [Automation](../admin/automation.md).

[Open a new keyword reply in Interline :lucide-arrow-right:](https://app.interline.chat/automation/create/keyword-reply){ .md-button target="_blank" rel="noopener" }

![A keyword reply for the word hours, with the reply and a live preview](../assets/media/keyword-reply.png){ width="820" }

## Set it up

1. Go to **Automation → New automation → Keyword reply**.
2. Type a **keyword** and press **Enter**. Add as many as you need; any one of them triggers the reply.
3. Choose how each keyword matches:
    - **exactly** — the message is only that word.
    - **contains** — the word appears anywhere in the message.
    - **starts with** or **ends with**.
4. Write the **Reply**. Leave it empty if you only want to tag the contact or add them to an audience.
5. Turn on **Close the conversation after replying** if no one needs to follow up.
6. Optionally, under **Also**, **Tag the contact** or **Add to audience**.
7. Choose the **Channels**, or leave **All channels** ticked.
8. Click **Turn on**, or **Save as off** to finish later.

Capital letters and extra spaces don't matter: `hours` also matches `HOURS`.

!!! tip "Be careful with contains"
    A short word set to **contains** can match messages you didn't expect. Use **exactly** unless you have a reason not to.

You can personalize the reply with variables and a fallback, such as `{{firstName|there}}`. See [Use the customer's name](../admin/auto-responders.md#use-the-customers-name).

## More options

- **Listen to** — **every message** (the default), or only **the message that opens a conversation**.
- **Only reply** — **any time**, **when open**, or **when closed**, based on your business hours.

The rest are shared with other automations. See [More options](../admin/automation.md#more-options).

## Common uses

- **Quick answers** — `HOURS`, `LOCATION`, or `MENU`.
- **Sign-ups** — `JOIN` adds the contact to an audience for your next [campaign](../broadcast/index.md).
- **Sorting** — a keyword tags the contact so your team can filter for it later.

!!! note "You don't need a keyword for STOP"
    Opt-outs are handled for you. See [Opt-outs](../admin/automation.md#opt-outs).

Need a back-and-forth, such as asking a question and acting on the answer? Build a [custom flow](../admin/custom-flows.md).
