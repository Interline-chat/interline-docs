---
description: Interline loads blank or partly, new messages only appear after a refresh, or files won't load? Your company network or web filter may be blocking it. Here's the list of hostnames to allow.
---

# If you have problems loading the page

Some company networks and web filters block parts of Interline. When that happens you may see:

- The page loads blank, or only partly.
- New messages only show up after you refresh.
- Attachments or profile pictures won't load or upload.

**The fix:** send this page to your IT team or web-filtering provider and ask them to allow the hostnames below.

## Hostnames to allow

**App**

- `app.interline.chat`
- `d3cpwkrmwdb2tl.cloudfront.net`

**Files (attachments and profile pictures)**

- `interline-production-storage.s3.us-east-1.amazonaws.com`
- `profile-images-interline.s3.us-east-1.amazonaws.com`

**Live updates and notifications**

- `*.pusher.com`

!!! note "For your IT team"
    - All traffic is HTTPS on port **443**.
    - Live updates use a secure websocket (`wss://`). Some filters handle websockets separately from regular web traffic, so make sure it's allowed too.
    - `*.pusher.com` means `pusher.com` and all of its subdomains.

Once the hostnames are allowed, reload Interline.

## Connecting WhatsApp

Connecting a WhatsApp channel uses a Facebook sign-in window, which needs a few extra hostnames. This is only needed while connecting WhatsApp, not for day-to-day use. See [Connecting WhatsApp: what needs to be allowed](admin/channels.md#connecting-whatsapp-what-needs-to-be-allowed).
