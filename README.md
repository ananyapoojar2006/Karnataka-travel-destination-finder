# Karnataka Explorer — Travel Destination Finder

A responsive frontend project using HTML, CSS and vanilla JavaScript.

## Included
- 121 destinations across North Karnataka, South Karnataka, Central Karnataka, Coastal Karnataka and Western Karnataka.
- Search by place, district or region.
- Filters for beach, mountain, city, adventure, heritage, nature, wildlife, waterfall and religious destinations.
- Destination detail popup, saved favourites and responsive layout.

## How to run
1. Extract this ZIP file.
2. Open the `travel_destination_finder` folder in VS Code.
3. Open `index.html` in a browser, or right-click it and choose **Open with Live Server**.
4. Keep an internet connection enabled so the remote photographs and fonts can load.

## Important image note
The current version uses illustrative category-based Unsplash photographs. They are visual placeholders and are not guaranteed to be photographs of the exact named destination. For a final college submission, replace them with verified destination-specific photographs and provide image credits.

## Data note
This is a curated list of 117 notable tourist destinations, not literally every village, temple or local attraction in Karnataka. Visiting seasons are broad guidance, not live conditions. Confirm access, timings and travel advisories before visiting.

## Destination pages (detail.html)
Every destination opens `detail.html?id=…` with: photo gallery at the top, an embedded Google map (needs internet), "Places in …" cards (short description, entry, access, location + *Show on map*), visitor information, nearby places and sources.
- **Full guides:** Gokarna, Udupi Krishna Temple, Murudeshwar, Malpe & St. Mary's, Jog Falls, Coorg (content in `details.js` / `details_more.js`).
- **All other places:** same layout built from `data.js`; entry/access show "not yet verified" until you or a later batch fills them in.
- **Photos:** every place has a folder in `images/<place-name>/` — drop `01.jpg … 20.jpg` there.
- **Categories:** Beach, Mountain, Adventure, Heritage, Nature, Wildlife, Waterfall, Religious (City removed).
- Hotels, food, activity prices and budgets were removed as requested.
