# Lantern Pocket

**Play immediately:** download and open `Lantern-Pocket-Field-Expedition.html` in Brave or another browser. It is the complete current edition in one file; no ZIP, server, dependencies or internet access are required to play. In GitHub, use **Download raw file** rather than the source preview.

The editable source and previous editions are in `site/`. Regenerate the standalone game with `python3 tools/single-file.py`.

Handheld edition of The Lantern Below. Open site/index.html in Brave; it works offline. The original world story is still included as site/classic.html. This edition migrates the previous pet's name, form, stage, care and discoveries if the same browser can see the classic save. The older save is not overwritten.

Care: clean mess before it is two days old. Feeding and resting don't consume a day; outings, completed drills and sitting together do. Three such activities or Next day advance the game clock. Inactive real time doesn't progress the clock. Trust and grudge are separate, and later care can rebuild trust. Growth has three juvenile branches and fifteen mature branches (nine affinity, three devoted, three guarded). The field journal records forms and life events; shelter a mature partner before trying a new lineage.

Three drills: pulse timing, wind step and lantern memory. Cup day is every 30 in-game days. Win two rounds against each of three rivals; the challenger style, form, training, care and trust all affect the outcome. Roam can trigger one of 24 interactive events, each with two outcomes.

Bootstrap: mobile/offline (and dependencies). With Chromium and npm ci, run python3 run.py browser, python3 run.py mobile, python3 run.py offline, and python3 run.py browser --archive out/site.zip.

## Field Expedition
`site/index.html` is now the Expedition edition. `site/pocket.html` is the previous handheld, which retains its own save; the expedition shows that previous partner in the journal without silently changing its species or overwriting the save. `site/classic.html` still holds the original story. The fifty upgrade notes are accessible from the latest game footer.

Play Care for individual needs, Explore for routes, Drills for skill, Board for weekly quests, Cup on day 30 and Journal for discoveries. Six starting lineages have 78 possible forms. Twelve destinations, 24 illustrated encounters and a roster of up to three. Sound is opt-in. Decorative motion follows device accessibility settings. The downloaded archive requires all its files to remain together. No network access is required.

Add-on QA: `CHROME_PATH=/path/to/chromium node qa/expedition-matrix.cjs` tests all regional challenges, adult classifications, choice effects and monthly tournament restart. Mobile and offline journeys use the bootstrap probes.
