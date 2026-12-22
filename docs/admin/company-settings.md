---
description: Configure Interline company settings — organization profile, timezone, address, business hours, and workspace preferences like auto-away, composer defaults, and voice notes.
---

# Company Settings

Company settings hold your organization's details, opening hours, and the defaults everyone in the workspace starts with. Find them under **Settings → Company** — it's the first item in the Settings menu and the page Settings opens on.

[Open Company Settings in Interline :lucide-arrow-right:](https://app.interline.chat/settings/company){ .md-button target="_blank" rel="noopener" }

The page has three tabs: **Profile**, **Business hours**, and **Preferences**. Each tab has a bar at the bottom: **Save changes** saves, **Discard** throws away what you changed.

![Settings → Company, Profile tab: organization details and address](../assets/media/company-settings-profile.png){ width="820" }

## Profile

**Organization**

- **Name** — your company name. It's shown to contacts in signatures and the chat widget.
- **Website**, **Email**, and **Phone** — your company's contact details.
- **Timezone** — the timezone your business hours and reports follow (e.g. *New York (GMT-5)*). Set it correctly, since business-hours automations depend on it.

**Address** — street address, city, state / province, postal code, and country. Used for billing and compliance.

These details also feed the `{{org...}}` variables in [signatures](../agent/signatures.md#variables).

## Business hours

**Business hours** sets when your business is open. Outside these hours, an [auto-reply](auto-responders.md) can answer for you.

![The Business hours tab: Open hours toggle, quick presets, and a start and end time per day](../assets/media/company-settings-business-hours.png){ width="660" }

1. Turn on **Open hours**.
2. Start from a preset — **Weekdays, 9 to 5**, **Every day, 9 to 5**, or **Open 24/7** — or set each day yourself.
3. For each day, switch it on or off and set a **start** and **end** time. The copy icon at the end of a row copies that day's hours to the other days.
4. Click **Save changes**.

Under the table, a summary shows how many days and hours a week you're open. Times are in the timezone set on the **Profile** tab.

[Auto-replies](auto-responders.md), [keyword replies](../keywords/index.md), and [custom flows](custom-flows.md) use these hours to tell whether you're open or closed. An auto-reply can also have its own hours.

!!! tip "Set timezone and hours first"
    Configure your **timezone** and **business hours** early. Automations that respond "during business hours" rely on them, so after-hours auto-replies and keyword responses fire at the right times.

## Preferences

**Preferences** holds workspace-wide defaults.

![The Preferences tab: Presence, Composer defaults, and Audio](../assets/media/company-settings-preferences.png){ width="660" }

### Presence

**Set idle agents to Away after** — how long an agent can be idle before their status changes to **Away** on its own. Pick **15 min**, **30 min** (the default), **1 hour**, or **Custom** (between 1 and 1,440 minutes). This is separate from business hours.

### Composer

The starting values for everyone in your organization:

- **Default send button** — whether the main button in the reply composer is **Send** or **Send and close**. The other action stays in the menu next to it.
- **Send shortcut** — the key that sends a reply: **Ctrl + Enter** or **Enter**. With **Enter**, **Shift + Enter** starts a new line. Not used on mobile.
- **Members can change these** — when on, each user can pick their own values under their profile (see [Your send preferences](../agent/reading-and-replying.md#your-send-preferences)). When off, everyone uses the values set here.

### Audio

- **Transcribe incoming audio** — shows a text transcript under each voice note and voicemail, and makes it searchable.
- **Send voice notes** — shows a microphone in WhatsApp conversations so agents can record and send voice notes.

!!! note "Billing"
    For most organizations, the Interline team handles invoices, and changes to users, inboxes, and numbers go on your regular invoice. **Settings → Billing** (admins only) says so when that's the case. Contact support with any question about your plan or an invoice.
