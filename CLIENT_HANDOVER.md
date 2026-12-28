# CHILLI N SOY — Website handover

## Website features
- Table reservations remain separate from Events & Functions enquiries.
- The event enquiry invitation popup appears once per browser session after five seconds. Visitors can close it or choose “Maybe later”.
- The chatbot is positioned at the bottom-left and has a small animated robot-style launcher.
- WhatsApp contact remains at the bottom-right.

## Important before going live
1. Confirm the restaurant's WhatsApp number, phone number, address, opening hours, menu and prices.
2. Test every page and link on a phone and desktop.
3. Test the event form and table enquiry flow. WhatsApp messages are only delivered after the visitor presses Send.
4. The current chatbot is a scripted FAQ assistant, not a live AI service.
5. This static website does not store customer enquiries in a database or notify staff automatically. For a true enquiry inbox, connect a backend/database or a form service and configure access for the owner.
6. Add a privacy notice that accurately explains what customer details are collected and how they are used.

## GitHub Pages deployment
See the GitHub Pages documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

For a basic static deployment, upload the contents of this folder (so `index.html` is at the repository root) to a GitHub repository, then open Settings → Pages and publish from the `main` branch and `/(root)`.

## Client ownership
Best handover: create the repository under the client's GitHub account from the start, or transfer the repository to the client after launch. If you keep it in your account, invite the client as a collaborator with the access level they need. The domain should be registered in the client's name/account, with the client retaining billing and DNS access.
