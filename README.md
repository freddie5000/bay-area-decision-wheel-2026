# Bay Area Decision Wheel 2026

A lightweight browser app that turns a planning sheet into a spinning-wheel randomizer for the April 5-9, 2026 Bay Area visit.

## What it does

- Lets you switch between an `eat` wheel and a `do` wheel.
- Builds a shortlist from the sheet using day, timing, energy, vibe, and travel filters.
- Spins an animated wheel to pick the winner.
- Keeps the day timeline and open windows nearby so the random pick still makes sense.

## Sheet source

The app is seeded from this Google Sheet snapshot:

[Nato Bay Area visit 2026](https://docs.google.com/spreadsheets/d/1JHfL8ypo4hFPHtUmg20hCqtZxTk0JSGic1ZyHk2cctw/edit?gid=0#gid=0)

Because this is a static app, the sheet data is embedded in `app.js` rather than fetched live in the browser.

## Run locally

Open the file directly:

```bash
open /Users/freddie/Documents/Playground/index.html
```

Or serve it locally:

```bash
cd /Users/freddie/Documents/Playground
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Notes

- The embedded trip data reflects the sheet as read on April 1, 2026.
- Some idea locations are inferred from the text labels in the sheet so the app can score "nearby" suggestions.
- If the sheet changes later, update the `TRIP_DATA` object in `app.js`.
