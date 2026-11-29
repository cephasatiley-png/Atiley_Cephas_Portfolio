Atiley Cephas - Portfolio Website
Open index.html in a browser, or upload the folder to any static host (Netlify, Vercel, GitHub Pages).
- index.html is self-contained: HTML, CSS, JavaScript, portrait photo and the CV PDF are all inside it.
- assets/Atiley_Cephas_CV.pdf is a standalone copy of the A4 CV.
- Instagram buttons are linked to instagram.com/kingdelims (change the IG constant in index.html to update).
  to your profile URL, for example: const IG="https://www.instagram.com/yourhandle";
- Needs internet only for Google Fonts (Bricolage Grotesque, Inter, Cormorant Garamond).

NEW: Report and Gallery
- assets/Atiley_Cephas_IT_Intern_Progress_Report.pdf is the downloadable report (Report section, linked by relative path, keep it inside assets/).
- Gallery categories: Networking, Hardware, UI/UX Design. Click "Add media" (or drag and drop) to upload photos and videos.
- Uploads are stored in the browser you upload from (IndexedDB). They survive refreshes but are NOT visible to other visitors or other devices.
  To publish permanently, host the files in the folder and ask for them to be added to the page, or keep your master copies elsewhere.
