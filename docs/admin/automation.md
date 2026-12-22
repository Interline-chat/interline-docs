---
description: Automate Interline with auto-replies, keyword replies, assignment, closing rules, and custom flows — create, turn on, and check what each automation did.
---

# Automation

Automations handle messages and conversations for you: they reply, assign, tag, and close without anyone doing it by hand. You build and manage them from **Automation** in the left navigation.

[Open Automation in Interline :lucide-arrow-right:](https://app.interline.chat/automation){ .md-button target="_blank" rel="noopener" }

Managers and admins create and edit automations. Agents see a note that automations are managed by their admins.

## The Automations page

![The Automations list with name, when it runs, channels, last run, runs today, and an on/off switch](../assets/media/automation-list.png){ width="820" }

Each row shows the automation's **name**, **when** it runs, its **channels**, its **last run**, how many **runs today**, and a switch to turn it **on** or **off**. Search by name, or filter by **Status**, **Channel**, and **Kind**.

The **⋯** menu on a row has **View**, **Edit**, **Duplicate**, and **Delete**. A duplicate starts turned off, so you can change it before it runs.

## Create an automation

Click **New automation** and pick a template:

![The New automation page with its templates](../assets/media/automation-templates.png){ width="820" }

| Template | What it does |
|----------|--------------|
| [Auto-reply](auto-responders.md) | Answers automatically, for example when you're closed. |
| [Keyword reply](../keywords/index.md) | Replies when someone sends a word like `HOURS` or `MENU`. |
| [Assign or unassign](auto-assign.md) | Sends conversations to a person or team, or back to the queue. |
| [Close conversations](#close-conversations) | Closes conversations that match a rule. |
| [Custom flow](custom-flows.md) (Beta) | Checks, branches, waits, and AI steps, built step by step. |

Every template opens as one form. While you fill it in, **Preview** shows what the customer sees and **How this runs** sums it up in plain words. Then choose:

- **Turn on** — saves it and starts it right away.
- **Save as off** — saves it without starting it.

Need more than the form offers? **Customize in builder** opens the same automation as a [custom flow](custom-flows.md).

## Build with AI

Click **Build with AI**, describe what should happen, and click **Draft automation**. For example: *When a new conversation opens outside business hours, reply that we're closed and tag it After hours.*

You get a draft with its steps, plus a list of things to **check before turning it on**. Click **Create automation** to save it. It's created turned off, so you can review and edit it first. Each draft uses 5 [AI credits](ai-assistant.md#usage).

## More options

The templates share these settings under **More options**. Replies have a few more.

![More options on a keyword reply](../assets/media/automation-more-options.png){ width="600" }

- **Don't repeat within** — wait 1 hour, 24 hours, or a time you set before it runs again on the same conversation.
- **Don't reply if a teammate is assigned** — stay out of the way once someone has the conversation. The wording differs slightly per template.
- **Only when…** — add rules on the **message text**, a **contact tag**, or a **contact field**.
- **Only reply if quiet for** (replies only) — reply only when there have been no messages in the conversation for that long.

## Close conversations

Closes a conversation when a message matches your rules, for example when a customer sends just "thanks".

1. Go to **Automation → New automation → Close conversations**.
2. Under **Close the conversation when**, set the message rule. Click **Add rule** for more.
3. Choose whether it runs on **Every message** or **Open conversation only**.
4. Pick the **Channels**, then click **Turn on** or **Save as off**.

You need at least one rule, channel, or contact tag filter, so it can't close everything by accident.

## See what an automation did

Click an automation to open it. **Overview** shows how it runs, the runs today, failures in the last 7 days, and how many are waiting. **Activity** lists the runs with the time, conversation, and outcome:

| Outcome | Meaning |
|---------|---------|
| **Done** | It did something, such as sending a reply or assigning. |
| **Skipped** | It didn't act. The reason is shown, for example *inside business hours* or *no keyword matched*. |
| **Waiting** | It's still running, waiting for a reply or for someone to be available. |
| **Failed** | Something went wrong. Open the run to see which step. |

If an automation didn't act when you expected it to, turn on the option to include skipped runs. The reason is usually there.

## Opt-outs

When a contact sends just **STOP** or **UNSUBSCRIBE**, Interline marks them as opted out and automations stop messaging them. You don't need to build a keyword for it.

## Related

- [Company Settings](company-settings.md#business-hours) — the business hours that automations follow.
- [Teams](teams.md) — share conversations between several people.
- [AI Assistant](ai-assistant.md#automations) — turn on AI steps and manage intents.
