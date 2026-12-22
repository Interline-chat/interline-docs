---
description: Connect a Google (Gmail / Google Workspace) or Microsoft (Outlook / Microsoft 365) email account to Interline so your team can send and receive email from the shared inbox.
---

# Connecting an Email Channel

Interline connects directly to your **Google** (Gmail / Google Workspace) or **Microsoft** (Outlook / Microsoft 365) account, so email lands in your Interline inboxes alongside SMS and WhatsApp — and replies go out from your real address.

[Open Email Settings in Interline :lucide-arrow-right:](https://app.interline.chat/settings/channels/email){ .md-button target="_blank" rel="noopener" }

Connecting takes about two minutes and doesn't require any DNS or IT setup: you sign in with the account you want to connect, and Interline takes care of the rest.

!!! note "Who can do this"
    Connecting channels is done under **Settings**, which requires admin access. You'll also need the login credentials for the email account you're connecting.

## Open the Email channel settings

Go to **Settings → Channels**. You'll see a card for each channel type — SMS, WhatsApp, and Email. Expand the **Email** card (the chevron) to see how many addresses are active and how many messages went out today, then click **Email Settings**.

![Opening Email settings: Channels page → expand the Email card → Email Settings](../assets/media/email-open-settings.gif){ width="820" }

The Email settings page lists every connected account on the left. Selecting one shows its settings on the right, in three tabs: **General**, **Connection**, and **Signature**.

## Connect the account

Click **+ Add new email account** (bottom of the accounts list). A dialog asks which provider the account belongs to — after you sign in, Interline asks how to configure the new channel:

![Connecting an account: Add new email account → choose Google or Microsoft → configure the channel](../assets/media/email-connect-account.gif){ width="820" }

=== "Google"

    1. Choose **Sign in with Google**. A Google sign-in window opens.
    2. Pick the Google account you want to connect (or enter its address and password).
    3. Google shows what Interline is asking to access — reading and sending mail on that account. Click **Continue / Allow**.
    4. The window closes on its own and you're back in Interline.

    Works with regular **@gmail.com** addresses and **Google Workspace** addresses on your own domain.

=== "Microsoft"

    1. Choose **Sign in with Microsoft**. A Microsoft sign-in window opens.
    2. Pick the Microsoft account you want to connect (or enter its address and password).
    3. Microsoft shows the permissions Interline is requesting — reading and sending mail on that account. Click **Accept**.
    4. The window closes on its own and you're back in Interline.

    Works with **Outlook.com** addresses and **Microsoft 365** work accounts on your own domain.

!!! tip "Nothing to configure at your provider"
    You're signing in directly with Google or Microsoft, so there are no server addresses, app passwords, or DNS records to set up. Interline never sees your password — the provider only hands Interline a secure token for mail access, which you can revoke at any time from your Google or Microsoft account settings.

## Configure the channel

Once the sign-in succeeds, Interline asks how this account should behave:

![The Configure Email Channel dialog](../assets/media/email-configure-modal.png){ width="460" }

- **Channel Name** — how this account appears around Interline (channel pickers, settings). Defaults to the provider and address; rename it to something your team recognizes, like *Orders* or *Support*.
- **Route emails to inbox** — which [inbox](inboxes.md) new email conversations land in. You can change this later, or add an [assign automation](auto-assign.md) to hand them to a person or team.
- **Include junk & spam mail** — off by default. When enabled, messages that Google/Microsoft filed as spam also appear as conversations, so nothing legitimate slips through unseen.

Click **Connect Account**. The account appears in your Email accounts list and starts syncing — incoming email shows up as conversations in the inbox you chose, and your team can reply from the [Inbox](../agent/index.md) like any other message.

## After connecting

Select the account in **Email Settings** to manage it.

**General**

- **Rename** the channel — click the pencil next to its name.
- **Inbox** — move it to a different inbox.
- **Send from this channel** — switch it off to stop agents sending from this address without disconnecting it.
- **Delete channel** — remove the account. Past conversations stay readable.

**Connection**

- **Check connection** — test that Interline can still reach the account.
- **Reconnect** — sign in to Google or Microsoft again, for example after a password change at the provider.
- **Bring in junk & spam** — when on, mail your provider marked as junk or spam opens as a conversation.
- **Outlook folders → Sync now** (Microsoft) — re-sync your spam, junk, and trash folders after changes on the Outlook side.
- **Import Google contacts** (Google) — adds the account's address book to [Contacts](../agent/contacts.md), tagged *Google Contacts (address)* so you can filter them. **Re-sync** imports it again later.

**Signature** — the channel's [default signature](channels.md#default-signature).

!!! note "Disconnecting an account"
    Removing an email account stops new mail from syncing, but existing conversations stay in Interline. You can also revoke Interline's access from your Google or Microsoft security settings — the channel will then show as disconnected until you reconnect it.

## Troubleshooting

- **The sign-in window closed but nothing happened** — pop-ups may be blocked. Allow pop-ups for Interline and try again.
- **Wrong account got connected** — disconnect it, then reconnect and pick the right account in the provider's account chooser.
- **Channel shows as disconnected** — open the account's **Connection** tab and click **Reconnect**. This usually happens after a password change or when your organization's IT revokes third-party access.
- **Microsoft 365 says "Need admin approval"** — some organizations require an IT admin to approve new apps before employees can connect them. See [Microsoft 365: Admin Approval Required](microsoft-admin-approval.md) for what to do (and what your admin needs to click), then sign in again.
