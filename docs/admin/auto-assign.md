---
description: Assign Interline conversations automatically — to a team, a person, or back to the queue — and tag contacts as conversations come in.
---

# Assign or Unassign

This automation decides who gets a conversation. Use it to share new conversations between a team, send them to one person, or put them back in the queue.

[Open a new assign automation in Interline :lucide-arrow-right:](https://app.interline.chat/automation/create/assign){ .md-button target="_blank" rel="noopener" }

![The Assign form: assign to a team, a person, or nobody, with a live preview](../assets/media/auto-assign-form.png){ width="820" }

## Set it up

1. Go to **Automation → New automation → Assign or unassign**.
2. Under **Assign to**, choose:
    - **A team** — Interline picks a member of the [team](teams.md) for you.
    - **A person** — always the same teammate.
    - **Nobody: put it back in the queue** — removes the current assignee.
    - **Don't change the assignee** — useful when you only want to tag.
3. Optionally, choose tags under **Tag the contact**.
4. Under **Run on**, choose **Open conversation** (new or reopened conversations) or **Every message**.
5. Choose the **Channels**, or leave **All channels** ticked.
6. Click **Turn on**, or **Save as off** to finish later.

## Assigning to a team

- **How** — **Team default** follows the team's own setting. You can also pick **Round robin** (takes turns) or **Least busy** (fewest open conversations) for this automation.
- **If no one is available, keep trying for** — how long Interline waits for someone to become available. The default is 3 minutes. If nobody is free by then, the run shows as **Failed** in the automation's activity and the conversation isn't assigned.

## Good to know

- Open **More options** to skip conversations that already have an assignee, or to add rules on the message, a contact tag, or a contact field.
- To move a conversation to another inbox, use the **Move to another inbox** step in a [custom flow](custom-flows.md). The inbox new conversations land in is set on the [channel](channels.md#general).

Related: [Teams](teams.md) and [More options](automation.md#more-options).
