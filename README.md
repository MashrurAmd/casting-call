# Casting Call

Website for Casting Call, an independent casting agency in Bangladesh: talent roster, profiles, magazine, notice board, talent registration, membership and enquiries.

Plain HTML, CSS and JavaScript, so there is no build step. Open `index.html` or serve the folder.

## Making forms reach the agency

Edit `js/config.js`:

- `formEndpoint`: a form-to-email service URL (for example a Formspree form). Registrations, enquiries and membership requests are posted there.
- `contactEmail`: the agency inbox, used for a "Send by email" fallback.

Without either, submissions are saved only in the visitor's own browser and appear on the Agency desk page (`#/desk`) of that browser.

## Note

Member access, the Magazine editor and the Agency desk run in the browser and are not secure. Real payments, logins and protected media need a server.
