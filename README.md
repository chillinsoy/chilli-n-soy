# CHILLI N SOY Website Bundle

A multi-page, mobile-first restaurant website made with plain HTML, CSS and vanilla JavaScript for TrebEdit.

## Open in TrebEdit
1. Extract `CHILLI_N_SOY_TrebEdit_Bundle.zip` on your phone.
2. In TrebEdit, open the extracted `CHILLI_N_SOY` folder.
3. Open `index.html` and use Preview. Keep the folder structure unchanged.
4. Internet is needed for Google Fonts, embedded Google Maps and WhatsApp links. The site itself works locally without a build step.

## Pages
- `index.html` — homepage and short branded intro animation (once per browser session).
- `menu.html` — searchable, filterable menu with half/full price selector.
- `about.html` — brand story.
- `gallery.html` — food gallery with keyboard-accessible lightbox.
- `reservation.html` — validated WhatsApp reservation enquiry.
- `events.html` — dedicated Events & Functions enquiry form, separate from table reservations. It collects customer contact details, event date/type, guest count, requirements and a preferred callback time, then prepares a WhatsApp message for the restaurant.
- `contact.html` — supplied address, click-to-call, map and directions.
- Homepage includes a frequently asked questions section; a restaurant FAQ chatbot is available across the pages.
- `privacy.html`, `terms.html`, `404.html`.

## Supplied business details
**CHILLI N SOY** · Established 2018

Address: D/2, Ambedkar Path, Jyotipuram Colony, Rukanpura, Patna, Bihar 800014

Phone: 7004988571 · WhatsApp: +91 7004988571

## Images
The first five supplied photographs are stored in `assets/images/` and used as food/product photography. The last four supplied menu images are preserved in `assets/menu-reference/`. The website uses the product photographs in the homepage and gallery; original menu artwork is retained as references.

## Important implementation notes
- Reservation form opens WhatsApp with a prefilled enquiry. It does **not** book or confirm a table; the restaurant must reply.
- Contact form is implemented as WhatsApp click-through rather than a server-side form, so no customer details are stored by this static website.
- Google Maps uses the exact supplied address in a search/embed URL; verify the pin in Google Maps before publishing.
- Opening hours, social profiles, testimonials, awards, ratings and coordinates were not supplied, so none are invented.
- `sitemap.xml` and `robots.txt` contain `YOUR-DOMAIN.example`; replace this with the final deployed domain.
- Menu items and prices are transcribed from the supplied menu images. Please verify before going live, especially spelling and current pricing.

## Menu pricing captured from supplied images
Half / Full: Chowmein — Veg 45/90, Egg 60/120, Chicken 80/160, Mix 90/180, Paneer 80/160, Schezwan 70/140, Veg Mix 90/180.

Half / Full: Fried rice — Veg 45/90, Egg 60/120, Chicken 80/160, Mix 90/180, Chicken Triple 110/220, Veg Mix 90/180, Paneer 80/160, Schezwan 70/140.

Half / Full: Chilly chicken & Manchurian — Chicken Chilly Boneless 90/180, Chicken Chilly Bone 70/140, Garlic Chilly Bone 90/180, Garlic Chilly Boneless 100/200, Chicken Manchurian Boneless 100/200, Veg Manchurian 60/120, Paneer Chilly 80/160.

Single price: Veg Roll 30, Paneer Roll 70, Single Egg Roll 50, Double Egg Roll 60, Single Egg Chicken Roll 80, Double Egg Chicken Roll 90, Double Egg Double Chicken Roll 130, Single Egg Double Chicken Roll 120, Plain Chicken Roll 70, Veg Mix Roll 90, Egg Paratha 25.


## Added customer features
- ChilliBot has an animated humanoid robot character, English/Hindi language selection, suggested questions, a typing indicator and a streamed-style reply animation. It answers common restaurant FAQs using the information supplied for this site. It is a local scripted assistant, not a live AI model; unknown questions are directed to the restaurant team.
- The Events & Functions page is a separate callback-request workflow and is not a table booking. It collects the customer's name, phone, optional email, event type/date, guest count, preferred time, preferred callback time and requirements. WhatsApp opens with the details addressed to +91 70049 88571; the customer must tap Send. The restaurant team can then review the request and call the customer. Because this is a static website, submissions are not silently transmitted or stored on a server.
- The FAQ answers use only supplied business details. Opening hours and availability are not assumed; customers are asked to contact the restaurant.
\n\n- The homepage now has a dedicated Events & Functions enquiry segment with its own CTA. Table reservations remain on the separate `reservation.html` page.\n- The floating WhatsApp and chatbot controls are vertically offset on desktop and mobile to prevent overlap.\n

### ChilliBot note
ChilliBot is a friendly, animated bilingual (English/Hindi) FAQ interface. Its answers are scripted in the website JavaScript and do not connect to a live AI service. Do not describe it to customers as a human operator or a fully AI-powered chatbot.
