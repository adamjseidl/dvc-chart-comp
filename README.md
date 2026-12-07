# DVC Resort & Stay Planner

A browser-based Disney Vacation Club stay comparison tool with bundled official point charts for October 20, 2026 through December 31, 2028.

## Run

Open `index.html` directly in a browser. No package installation, build step, server, or database is required.

Choose an earliest check-in date and select a resort, room, and view/category. The comparison appears when the date and all resort selections are ready. Each night loads the rate for its actual date automatically. Select **Manual Points Entry** at the bottom of the resort list to enter your own rates. Before rates are available, point values display as dashes.

## Compare stays

- Compare up to three resort/room/period selections, including manual rates. Use the resort tabs above the main table or in the selection panel to switch the active selection. Each checkout result lists one points row per resort.
- Seven columns compare the earliest check-in date and the following six dates, with the chosen date’s weekday first. Date and weekday headings stay aligned across the main table and all results.
- Add colored checkout lines and drag them to change stay lengths. Each line sits below its checkout day; checkout-day points are excluded.
- Friday/Saturday nights use weekend points. Saturday/Sunday days are weekend days for activity planning.
- Rest-day intervals normally count after arrival: every other day means days 3, 5, 7, etc. Counting travel days as park days moves rests one day earlier to days 2, 4, 6, etc. Travel days themselves remain park days when the checkbox is enabled.
- The main table always shows 30 days. Rest Days settings live in a separate collapsed white panel above Stay totals on desktop and above the main table on mobile.
- Park days exclude rest days. An optional checkbox counts arrival and departure as park days; it starts unchecked and also updates park-day ranking tie-breakers.
- Checkout lines, rest intervals, and park/travel-day counts are shared across resort tabs.
- Enable rankings within Stay totals to compare the seven options separately for each stay. Rankings use the active resort tab; inactive resort point rows are not colored as winners or losers. Drag the rule grips or use the arrow buttons to reorder priorities. Lower-priority rules only break ties; all tied Best/Worst columns are marked.
- Mobile layouts stack day/point labels and provide collapsible controls. The chart initially shows three days after the latest checkout (at least eight rows). Show 7 more days reveals additional rows; Hide extra days trims them again. Dragging checkout lines stays within the visible rows and does not reveal rows or scroll automatically; use Show 7 more days to extend the table. Desktop always shows all 30 rows.

## Share comparisons

Use **Share Comparison** in Stay totals to copy a versioned URL snapshot. **Show encoded link** exposes the full URL for manual copying. Opening it restores the earliest check-in, up to three resort/room/view selections or manual rates, active tab, checkout lines and colors, rest/travel settings, ranking rule order and preferences, and expanded checkout details. Chart rates and results are recalculated from the bundled data.

State is stored in the URL fragment (`#comparison=v1.…`), with no server storage. Restored dates may be earlier than today if they are still within the bundled coverage. Invalid or unsupported links show a message without replacing the current comparison. When clipboard access is unavailable, the app selects the URL for manual copying.

Share from a hosted copy of the planner for links others can open. A link generated from a local `file:` page retains that local path and requires access to the same files. Copy again after changing settings to generate a new snapshot.

Run share-link encoding checks with `node --test tests/sharing.test.cjs`.

## Chart data

The `points-YYYY.json` files are the structured datasets. The matching `points-YYYY.js` files bundle the same data for direct browser use without a server. The 2027 and 2028 datasets each cover 829 room/view-and-period rate combinations across 17 official resort charts. Animal Kingdom Villas uses one chart for Jambo House and Kidani Village.

Source index: https://disneyvacationclub.disney.go.com/vacation-planning/points-charts

Each resort includes a link to its official chart. The 2026 and 2027 datasets also include the SHA-256 of the source PDFs, archived in `work/charts-2026/` and `work/charts/`. The 2026 dataset starts October 20 and covers 475 room/view-and-period combinations. `points-data.js` merges the years for the browser.

To regenerate and validate the 2026 and 2027 data (Python with `pdfplumber` required):

```sh
python3 work/build-points.py
python3 work/build-points-2026.py
```

Run `node --test` to check share links, chart coverage, and nightly rate lookups.

## Current limits

Verified chart coverage runs from October 20, 2026 through December 31, 2028. New comparisons start no earlier than the browser’s local date. A shared link can restore an earlier check-in within the chart coverage. Stays across New Year’s use the chart for each night. Nightly chart rates appear as dashes after December 31, 2028. Manual rates stay fixed across dates. Accommodation taxes at Aulani and Disneyland Hotel are separate from point totals.

## License

Original software and documentation are licensed under the [MIT License](LICENSE),
Copyright (c) 2026 Adam Seidl.

Disney's source charts and branding are not covered by that license. See
[Third-party notices](THIRD_PARTY_NOTICES.md) for scope, source attribution, and
trademark information. This is an independent project and is not affiliated with
or endorsed by Disney.
