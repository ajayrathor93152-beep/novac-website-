# NOVAC Engineering website

React, Vite, Tailwind CSS 4, React Router and Lucide icons.

    npm install
    npm run dev       # local development
    npm run build     # production files in dist/
    npm run preview   # serve the production build

- `src/data` holds the company facts, services and projects. Edit content here.
- `src/components` holds shared parts. `BuildingSection.jsx` is the interactive cutaway.
- `src/pages` has one file per page.

Upload the contents of `dist/` to the web root. Fallbacks for Apache, Netlify and Vercel are included, and the old `.html` addresses redirect to the new pages.

The enquiry form has no server. It opens a prepared message in the visitor's email app or WhatsApp.
See `CONTENT-NOTES.md` for what NOVAC still needs to confirm.
