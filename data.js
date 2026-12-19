// YOUR REAL DATA. One row per DAY. Add one new row each night at the bottom. Numbers only.
// One row per DAY. Add one new row each night. Numbers only.
// date, niche (clinic / real estate / ecommerce), planned/done (blocks), hours (real freelance work),
// posts, learn (1 if you learned that day, else 0), sent/replies/calls (outreach),
// clients (signed that day), money (rupees received that day).
// targets are WEEKLY. Colors: green = target met, blue = on the way, red = far behind.
window.DATA = {
  goal: 100000,
  targets: { blocks: 80, hours: 10, posts: 3, learn: 5, sent: 25, calls: 2 },
  days: [
    { date: "2026-12-19", niche: "", planned: 0, done: 0, hours: 0, posts: 0, learn: 0, sent: 0, replies: 0, calls: 0, clients: 0, money: 0 }
  ]
};
