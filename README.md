# Mission dashboard

One page. One data file. No build step. No server.

## Put it online (GitHub Pages)

1. Make a new GitHub repo. Name: `dashboard`. Use your own account, not the company's.
2. Upload `index.html` and `data.js`.
3. Repo Settings > Pages > Source: `main` branch, `/ (root)`.
4. Wait one minute. Open `https://YOUR-NAME.github.io/dashboard/`.

Make the repo private if you do not want the public to see your numbers.
(Pages on a private repo needs a paid plan. Free plan: keep the repo public, and keep only numbers in it.)

## Update it (2 minutes each night)

Open `data.js`. Add one new row at the bottom of the `days` list. Copy the line above it, change the date and the numbers. Save and refresh the page.

## The filter

Buttons at the top: 7 days, 14 days, 30 days, All. A niche menu sits next to them.
Tiles, funnel, bars, verdict, and the daily log follow the filter. Weekly targets scale to the days you pick.
The money ring and milestones always use your whole data.

## Fields (one row per day)

| Field | Meaning |
|---|---|
| date | YYYY-MM-DD |
| niche | clinic, real estate, ecommerce |
| planned / done | Calendar blocks |
| hours | Real freelance work hours |
| posts | Posts published |
| learn | 1 if you learned something, else 0 |
| sent / replies / calls | Outreach |
| clients | Clients signed that day |
| money | Rupees received that day |

Add `?demo` to the page address to preview with sample numbers.
