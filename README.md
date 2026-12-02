# 21MEO102T – Reverse Engineering & 3D Printing Exam Hub

Static site (no build step). Deploy on Vercel:

1. Push this folder to a GitHub repo (or run `npx vercel` inside it).
2. On vercel.com → *Add New Project* → import the repo → Framework Preset **Other** → Deploy.

Content lives in `data/unit1.js … unit5.js` (notes, MCQs, important questions) and `data/meta.js` (exam pattern, PYQ matrix).
Edit those files to add or fix content; `app.js` renders everything.
