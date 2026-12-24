BLUESKY CAPITAL ACS - WEBSITE (HOSTING VERSION)

Upload the CONTENTS of this folder (index.html and the assets folder) to the
root of your web hosting (for example public_html on Hostinger / GoDaddy cPanel,
or drag-and-drop the folder into Netlify / Vercel / Cloudflare Pages).

Folder structure
  index.html                      Main page (all pages run from this one file)
  assets/css/site.css             Website design and layout
  assets/css/fonts.css            Font definitions
  assets/fonts/                   Font files
  assets/js/app.js                Website content, pages, team, advisory board, PDF builder
  assets/js/vendor/jspdf...js     PDF library used by the Download buttons
  assets/img/brand/               Logo, favicon, skyline image
  assets/img/industries/          Industry images
  assets/img/team/                Leadership and advisory board photos
  assets/img/hero-poster.webp     First frame of the home page video
  assets/video/hero.mp4           Home page background video

Notes
- Keep the folder structure exactly as it is; file paths are relative.
- To replace a photo, upload a new file with the same name in assets/img/team/.
- Text, team members and advisory board details are in assets/js/app.js.
- The site must be opened through a web address (http/https). Opening index.html
  by double-clicking it on a computer may stop the PDF downloads from working.

Contact forms
- All website forms (Contact, Discuss a Transaction, Channel Partners, Investors,
  Submit an Opportunity, Careers) are emailed to info@blueskycapitalacs.com through
  FormSubmit (formsubmit.co). No server code is needed.
- ONE-TIME ACTIVATION: after the site is live, submit the Contact form once. FormSubmit
  sends an activation email to info@blueskycapitalacs.com - click "Activate Form".
  From then on every submission arrives in that inbox. Also check the Spam folder once.
- To change the receiving address, edit FORM_TO near the top of assets/js/app.js.
