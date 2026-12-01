Atiley Cephas - Portfolio Website
==================================

FOLDER STRUCTURE
  index.html            public portfolio
  admin.html            private admin page (log in to upload / edit / delete gallery media)
  css/styles.css        site styles
  css/admin.css         admin page styles
  js/config.js          YOUR Supabase URL + key go here (see SETUP-GUIDE.md)
  js/site.js            site behaviour (theme, menu, typing text, contact form, CV download)
  js/gallery-static.js  items published WITH the site files (visible to everyone, no login needed)
  js/gallery.js         public gallery (shows the items above + anything uploaded via admin)
  js/admin.js           admin logic
  assets/               portrait.jpg, CV and report PDFs
  assets/gallery/       photos and videos listed in js/gallery-static.js
  supabase-setup.sql    run once in Supabase (creates storage + security rules)
  SETUP-GUIDE.md        step-by-step setup

QUICK START
  1. Follow SETUP-GUIDE.md (about 15 minutes, one time).
  2. Upload the WHOLE folder to Netlify / Vercel / GitHub Pages.
  3. Go to https://your-site/admin.html and log in.

EDITING OTHER THINGS
  - Instagram link: change the IG constant at the top of js/site.js
  - CV: replace assets/Atiley_Cephas_CV.pdf (keep the same file name)
  - Report: replace assets/Atiley_Cephas_IT_Intern_Progress_Report.pdf
  - Gallery categories (Networking / Hardware / UI/UX Design) are defined in
    js/gallery.js, js/admin.js, the <select> in admin.html and supabase-setup.sql.

Needs internet for Google Fonts and the gallery. Opening index.html directly from your
computer works for the design, but use a real host (or a local server) for the gallery/admin.
