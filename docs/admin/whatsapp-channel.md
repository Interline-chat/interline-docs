---
description: Connect a WhatsApp number to Interline — choose a setup type, sign in with Facebook, finish an incomplete setup, reconnect a number, and understand Meta's costs.
---

# Connecting WhatsApp

Connect a WhatsApp number so your team can answer it from the Interline Inbox. You sign in with Facebook, and Meta (the company behind WhatsApp) walks you through the rest. If you'd rather not do it yourself, ask your Interline contact to set it up with you.

[Connect a WhatsApp number in Interline :lucide-arrow-right:](https://app.interline.chat/settings/channels/whatsapp/activate){ .md-button target="_blank" rel="noopener" }

## Before you start

- A **Facebook account** that can manage your business in Meta.
- The **phone number** you want to use, close by, so you can receive a verification code.
- A **payment method** to add in Meta. [Meta charges for WhatsApp messages](#what-it-costs), not Interline.
- **Pop-ups allowed** for `app.interline.chat`. If your company filters the web, see [what needs to be allowed](channels.md#connecting-whatsapp-what-needs-to-be-allowed).

## Connect a number

1. Go to **Settings → Channels**, open **WhatsApp Settings**, and click **+ Activate new WhatsApp number**.
2. Click **Connect with Facebook**.
3. Choose how you want to connect, then click **Continue**.

    ![Choosing between New Setup, Coexistence Mode, and Migration](../assets/media/whatsapp-connect-type.png){ width="600" }

4. Sign in to Facebook in the window that opens and follow Meta's steps. Don't close it until it says you're done.

The number then appears in your WhatsApp list. Open its **General** tab to choose the [inbox](inboxes.md) its conversations go to.

### Which option to choose

| Option | Choose it when |
|---|---|
| **New Setup** | The number isn't on WhatsApp's business platform yet, and you'll only use it in Interline. |
| **Coexistence Mode** | You use the number in the **WhatsApp Business app** on a phone and want to keep using it there too. |
| **Migration** | The number is connected to another messaging platform and you're moving it to Interline. |

With **Coexistence Mode**, messages show both in Interline and on the phone. Update the WhatsApp Business app before you start. Meta lists its other requirements in [its guide for WhatsApp Business app users](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users){ target="_blank" rel="noopener" }.

## If you see "Setup is incomplete"

The number is connected but can't receive messages yet. Open it in **WhatsApp Settings** and read the notice at the top:

- **It asks for a payment method** — click **Set up billing in Meta**, add one, then come back and click **Complete setup**.
- **It doesn't mention payment** — click **Complete setup** to try again.

If it still doesn't finish, ask your Interline contact for help.

## If the Facebook window doesn't open

- **Couldn't reach Facebook** — an ad blocker or network filter is probably blocking it. Turn off the ad blocker for Interline, or ask your IT team to [allow Facebook's addresses](channels.md#connecting-whatsapp-what-needs-to-be-allowed).
- **Nothing happens** — allow pop-ups for `app.interline.chat` and click **Connect with Facebook** again.

## Reconnect a number

If messages stop sending or arriving, open the number's **Connection** tab and click **Reconnect**. Choose the same connection type as before and sign in with the **same phone number**. Your conversations stay where they are.

## After you connect

- **Create templates.** To write to a customer first, or more than 24 hours after their last message, you need an approved [WhatsApp template](channels.md#whatsapp-templates).
- **Set who answers.** [Assign new conversations](auto-assign.md) to a person or team, or send an [auto-reply](auto-responders.md).
- **Share your number.** Copy the **Chat link** from the **General** tab. Customers who open it start a chat with you.

## What it costs

Meta charges for WhatsApp messages and bills you directly, through the payment method in your Meta account. See your messages and estimated costs in [WhatsApp usage](channels.md#whatsapp-usage-and-meta-costs).
