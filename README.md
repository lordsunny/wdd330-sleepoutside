# BYU-Pathway Worldwide Online

## WDD 330 - Web Frontend Development II

### ⛺ SleepOutside Starter Code

- This repository is the start of the SleepOutside web application project for WDD 330. The repository contains branches which are checkpoints for the team and individual assignments throughout the course.

- <https://byui-cse.github.io/wdd330-ww-course/week01/team.html>

### Prerequisites

- You must have Node installed to run the following commands.
[WDD 330 Setup Environment](https://byui-cse.github.io/wdd330-ww-course/intro/)

### Common Workflow Commands

- `npm run lint` to run ESLint against your code to find errors.
- `npm run format` to run Prettier to automatically format your code.
- `npm run start` starts up a local server and updates on any JS or CSS/SCSS
- `npm run build` to build final files when you are ready to turn in.

---
_BYU-Pathway Worldwide improves lives through access to spiritually based, online affordable higher education. Its mission is to develop disciples of Jesus Christ who are leaders in their homes, the Church, and their communities._

## Week 01 setup and deployment

1. Run `npm install`, `npm run format`, `npm run lint`, `npm test`, and `npm run build`.
2. Use `npm run start` for local development; stop with Ctrl+C.
3. Render: create a Static Site connected to the team GitHub repository, branch `main`, build command `npm install && npm run build`, publish directory `dist`.
4. Replace the placeholders in `team.txt` with the actual Trello URL and team names. Agree on double quotes (the current configuration) or change both ESLint and Prettier together.
5. Add actual collaborators in GitHub. Pull before editing, make small commits, and use feature branches and reviewed pull requests. Complete the merge-conflict exercise with your team, remove practice branches after merging, and move the Trello card to Done only when completed.
6. Test the deployed home page, all four product pages, cart (empty and multiple items), and checkout page. Checkout is a starter page, not a real payment system.

The `dist` and `node_modules` folders are intentionally ignored. Build output includes the original runtime JSON and image files used by product and cart code.

## Week 03 — Expand Inventory

Copy `src/.env.sample` to `src/.env` locally. Set `VITE_SERVER_URL` to `https://wdd330-backend-osp8.onrender.com/` in Render's environment settings before rebuilding. The homepage links to four categories; listings and details use the course API. The existing checkout page remains a starter placeholder.

Run `npm install`, `npm run format`, `npm run lint`, `npm test`, and `npm run build` before committing. Test each category, a product detail, and adding an item to the cart in the browser. Create your own initials-based `--individual3` branch, review the changes with your team, and follow the required Trello and pull request steps.
