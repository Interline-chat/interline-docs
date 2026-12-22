---
description: Build a custom flow in Interline — combine replies, checks, waits, and AI steps into one automation with the visual builder.
---

# Custom Flows

!!! note "Beta"
    Custom flows are in beta, so some details may change.

[Open a new custom flow in Interline :lucide-arrow-right:](https://app.interline.chat/automation/create/custom){ .md-button target="_blank" rel="noopener" }

A custom flow is an automation you build step by step. Use one when a template isn't enough, for example to reply one way when you're open and another when you're closed, or to ask a question and wait for the answer.

![A custom flow that checks business hours, then sends a message or adds an internal comment](../assets/media/custom-flow.png){ width="760" }

Managers and admins can build custom flows.

## Build a flow

1. Go to **Automation → New automation → Custom flow**. You can also open any template and click **Customize in builder**.
2. Choose what starts it, under **When**:
    - **New or reopened conversation**
    - **Customer sends a message** — runs on every message.
3. Optionally, click **Add filter** to limit when it runs, for example to one channel.
4. Click **+** and choose the first step. Set it up in the panel on the right.
5. Keep adding steps with **+**. A step marked **Needs setup** isn't finished yet.
6. Click the name at the top to rename the flow.
7. Click **Turn on**, or **Save as off** to finish later.

![The step picker: Do something, Check something, Ask AI, and Wait or stop](../assets/media/custom-flow-steps.png){ width="400" }

## The steps

### Do something

- **Send a message**
- **Assign to a person**, **Assign to a team**, or **Move to another inbox**
- **Add a tag** or **Remove a tag**
- **Add to an audience**
- **Close the conversation**
- **Add an internal comment** — only your team sees it. Type **@** to mention someone.
- **Update a contact field**

### Check something

A check splits the flow into **Yes** and **No**, and each side gets its own steps. You can check:

- Is it outside business hours?
- Does the message mention certain words?
- Does the contact have a tag, or does a contact field match?
- Is someone assigned?
- Which channel or inbox is it in?
- Did this flow run here recently?
- Has the conversation gone quiet?

### Ask AI

AI reads the last few messages and picks the path. An admin has to [turn on AI in automations](ai-assistant.md#automations) first. Each AI step uses 3 [AI credits](ai-assistant.md#usage).

- **Classify intent** — splits into a path for each [intent](ai-assistant.md#intents) you choose, up to 8. Messages that match none of them take **Other**, and there's a separate path for **If AI is unavailable**.
- **Ask AI a yes/no question** — for example *Is the customer asking for a refund?* If AI is unsure or unavailable, the answer is **No**, so word the question so that No is the safe answer.

### Wait or stop

- **Wait for the customer to reply** — splits into **Replied** and **No reply** after the time you set.
- **Go to a later step** — jumps ahead in the flow.
- **Stop here** — ends the flow.
- **Stop and mark as failed** — ends it and shows it as Failed in the activity.

## If a step fails

Normally the run stops and shows as **Failed**. To do something else instead, open the step's **If it fails** tab and add a step there.

## Run settings

Click the settings icon next to **Save as off** to decide how the flow behaves next to your other automations:

- **After this runs** — let other automations run too (the default), or stop lower ones when this one starts or finishes.
- **Skip rules** — skip if this flow is already running on the conversation, or if another automation is mid-flow.
- **Message contacts who opted out** — off by default. Leave it off unless you're sure you're allowed to message them.

## Test it safely

1. Save the flow as off and read it through once more.
2. Add a filter so it only runs for a test, such as a tag that only your own contact has.
3. Turn it on and message your number from your phone.
4. Open the flow's **Activity** to see [what it did](automation.md#see-what-an-automation-did), then remove the filter.
