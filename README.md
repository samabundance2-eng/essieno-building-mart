# Essieno Building Mart

Website source, project photos, rotating hero videos, admin page, and Node.js server.

## Run locally

1. Install Node.js.
2. Run `node server.js` from this folder.
3. Open http://127.0.0.1:8080.

The server keeps visitor, enquiry, project, and admin data in a separate `essieno-data` folder. Keep that folder private and do not commit it.

Google reviews appear when `GOOGLE_PLACES_API_KEY` is configured; `GOOGLE_PLACE_ID` is optional.

GitHub Pages can host the static site only. Admin features, uploads, visitor counts, enquiries, and live review fetching need the Node.js server.
