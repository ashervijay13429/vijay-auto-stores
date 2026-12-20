VIJAY AUTO STORES | Website handover
Open website/index.html in a browser for a local preview. No build or database is required.
Source files
index.html - business content and contact links
style.css - desktop and mobile layout
script.js - brand logos, search, product dialog and WhatsApp links
products.js - catalogue rows [brand index, product title, image path or null]
assets/ and parts/ - keep these folders intact.

Deployment
Back up the existing site and its configuration first. Preview on staging.
Use website/ as the publish directory or copy its CONTENTS to the web root.
Keep index.html at the root. Preserve existing DNS and email settings unless a hosting change requires new web records.
Test HTTPS on both domain variants, and redirect the old /contact path to /#contact.
Check the logo, Products menu, filters, photos, WhatsApp enquiry and map links on mobile and desktop.
This is a static company site. The separate app and sample order form are excluded.
WhatsApp enquiries open a draft that the customer sends. No automatic email or stock sync is included.
