// DEMO DATA. ALL NUMBERS ARE FAKE. They only show how the page looks.
// To start for real: rename data-real.js to data.js (replace this file).
// One row per DAY. Fields: date, niche, planned/done (blocks), hours, posts, learn (1 if you learned, else 0),
// sent/replies/calls (outreach), clients (signed that day), money (rupees received that day).
window.DATA = {
  demo: true,
  goal: 100000,
  targets: { blocks: 80, hours: 10, posts: 3, learn: 5, sent: 25, calls: 2 }, // WEEKLY targets. The page scales them to the days you pick.
  days: [
    {date: "2026-12-19", niche: "clinic", planned: 3, done: 2, hours: 2.4, posts: 1, learn: 1, sent: 0, replies: 0, calls: 0, clients: 0, money: 0},
    {date: "2026-12-20", niche: "clinic", planned: 3, done: 3, hours: 2.2, posts: 0, learn: 0, sent: 0, replies: 0, calls: 0, clients: 0, money: 0},
    {date: "2026-12-21", niche: "clinic", planned: 3, done: 2, hours: 1.9, posts: 1, learn: 1, sent: 6, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2026-12-22", niche: "clinic", planned: 4, done: 3, hours: 1.6, posts: 0, learn: 1, sent: 7, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-23", niche: "clinic", planned: 3, done: 2, hours: 3.1, posts: 1, learn: 1, sent: 6, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2026-12-24", niche: "clinic", planned: 4, done: 4, hours: 3, posts: 0, learn: 1, sent: 7, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-25", niche: "clinic", planned: 3, done: 3, hours: 1.6, posts: 1, learn: 0, sent: 6, replies: 0, calls: 0, clients: 0, money: 0},
    {date: "2026-12-26", niche: "real estate", planned: 3, done: 3, hours: 2.9, posts: 0, learn: 1, sent: 6, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-27", niche: "real estate", planned: 3, done: 2, hours: 1.9, posts: 1, learn: 1, sent: 5, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2026-12-28", niche: "real estate", planned: 3, done: 2, hours: 3.3, posts: 0, learn: 1, sent: 7, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-29", niche: "real estate", planned: 4, done: 3, hours: 3.6, posts: 1, learn: 0, sent: 7, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-30", niche: "real estate", planned: 4, done: 4, hours: 1.8, posts: 0, learn: 1, sent: 9, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2026-12-31", niche: "real estate", planned: 3, done: 3, hours: 3, posts: 1, learn: 0, sent: 8, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2027-01-01", niche: "real estate", planned: 3, done: 3, hours: 2.4, posts: 0, learn: 1, sent: 8, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2027-01-02", niche: "ecommerce", planned: 3, done: 3, hours: 3.2, posts: 1, learn: 1, sent: 9, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2027-01-03", niche: "ecommerce", planned: 4, done: 4, hours: 3.7, posts: 0, learn: 1, sent: 8, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2027-01-04", niche: "ecommerce", planned: 4, done: 4, hours: 2.4, posts: 1, learn: 1, sent: 10, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2027-01-05", niche: "ecommerce", planned: 3, done: 3, hours: 4.2, posts: 0, learn: 1, sent: 10, replies: 1, calls: 0, clients: 0, money: 0},
    {date: "2027-01-06", niche: "ecommerce", planned: 4, done: 4, hours: 3.9, posts: 1, learn: 0, sent: 9, replies: 1, calls: 0, clients: 1, money: 18000},
    {date: "2027-01-07", niche: "ecommerce", planned: 3, done: 3, hours: 2.8, posts: 0, learn: 1, sent: 9, replies: 1, calls: 1, clients: 0, money: 0},
    {date: "2027-01-08", niche: "ecommerce", planned: 3, done: 3, hours: 2.6, posts: 1, learn: 0, sent: 8, replies: 1, calls: 1, clients: 0, money: 0}
  ]
};
