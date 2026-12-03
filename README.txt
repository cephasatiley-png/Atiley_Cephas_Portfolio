Atiley Cephas - Portfolio Website
==================================

FOLDER STRUCTURE
  index.html            public portfolio
  admin.html            private admin page (log in to upload, edit or delete gallery media)
  css/styles.css        site styles
  css/admin.css         admin page styles
  js/config.js          YOUR Supabase URL + key go here (see SETUP-GUIDE.md)
  js/site.js            site behavior (theme, menu, typing text, contact form, CV download)
  js/gallery-static.js  items published WITH the site files (visible to everyone, no login needed)
  js/gallery.js         public gallery (shows the items above + anything uploaded via admin)
  js/admin.js           admin logic
  assets/               portrait.jpg, CV and report PDFs
  assets/gallery/       photos and videos listed in js/gallery-static.js
  supabase-setup.sql    run once in Supabase (creates storage + security rules)
  SETUP-GUIDE.md        step-by-step setup

EXTRAS
  - assets/Atiley_Cephas.vcf   "Save contact" file (phone and WhatsApp numbers)
  - assets/favicon.svg         browser tab icon
  - assets/og-image.png        preview image for WhatsApp, LinkedIn and X (Twitter) link cards;
                               after you go live, change its path in index.html to the full
                               address, e.g. https://your-site/assets/og-image.png
  - 404.html                   "page not found" page (Netlify and Vercel use it automatically)
  - Print layout: press Ctrl+P (Cmd+P on Mac) for a clean printable version of the site

QUICK START
  1. Follow SETUP-GUIDE.md (about 15 minutes, one time).
  2. Upload the WHOLE folder to Netlify / Vercel / GitHub Pages.
  3. Go to https://your-site/admin.html and log in.

EDITING OTHER THINGS
  - Instagram link: change the IG constant at the top of js/site.js
  - CV: replace assets/Atiley_Cephas_CV.pdf (keep the same file name)
  - Report: replace assets/Atiley_Cephas_IT_Intern_Progress_Report.pdf (keep the same file name)
  - Gallery categories (Networking, Hardware and UI/UX Design) are defined in
    js/gallery.js, js/admin.js, the <select> in admin.html and supabase-setup.sql.

The site needs an internet connection for Google Fonts and the gallery. Opening index.html directly from your
computer works for the design, but use a real host (or a local server) for the gallery and admin page.
