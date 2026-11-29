SANCTUARY ITEM FORGE
====================

A small, self-contained Diablo II-inspired item generator. It runs entirely in a web browser and does not require a backend, account, build step, or external JavaScript library.

FILES
-----
index.html   Main page
styles.css   Layout and visual styling
app.js       Item generation, rendering, stash and import/export logic
README.txt   This file

RUN LOCALLY
-----------
1. Extract the ZIP archive.
2. Open index.html in a modern web browser.
3. Choose an item type, quality and item level, then click GENERATE ITEM.
4. Click “Save to stash” to keep an item in this browser.

HOST ON W3SCHOOLS SPACES
------------------------
1. Create a new W3Schools Space.
2. Upload index.html, styles.css and app.js into the same root folder.
3. Open the Space preview or published URL.

The app uses browser localStorage for the stash. Items are stored on the current browser/device, not on a server. Use Export to download a JSON backup and Import to restore it.

NOTES
-----
- The item names, modifiers and rolls are original, Diablo II-inspired combinations, not an exact reproduction of Blizzard's drop tables or game data.
- Custom vector item symbols are included in the JavaScript; no image assets are required.
- No login, backend, analytics or external libraries are needed.
- The stylesheet loads Cinzel and Inter from Google Fonts when internet access is available; system fonts are used as fallback if not.
- This fan-made project is not affiliated with or endorsed by Blizzard Entertainment.
