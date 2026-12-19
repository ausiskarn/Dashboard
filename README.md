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

Open `data.js`. Change the numbers in the last week line. Save. Commit.

At the start of a new week, copy the line, change `start`, set the numbers to 0.

## Fields

| Field | Meaning |
|---|---|
| planned / done | Calendar blocks |
| hours | Real freelance work hours |
| posts | Posts published |
| learn | Days you learned something |
| sent / replies / calls | Outreach |
| money | Rupees received |
| niche | Niche tested this week |

## Test it locally

Double-click `index.html`. It works without a server.
