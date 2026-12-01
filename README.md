# gmc-working-hours

Express.js web application with three pages (`Home`, `Our Services`, `Contact us`) and custom middleware that restricts access to working hours (Monday to Friday, 09:00 to 17:00).

## Stack

- Node.js
- Express
- EJS templates
- Plain CSS (`public/css/style.css`)

## Pages & Routes

- `GET /` — Home page
- `GET /services` — Services overview
- `GET /contact` — Contact details and inquiry form
- `POST /contact` — Validates form fields (`name`, `email`, `message`) and renders a confirmation message

Every page shares the navigation bar partial (`views/partials/navbar.ejs`) with links to `Home`, `Our Services`, and `Contact us`.

## Working-Hours Middleware

Access control lives in `middleware/workingHours.js` and is applied in `server.js` right before the page routes:

- Checks local server time with `Date`:
  - Weekday: `day >= 1 && day <= 5` (Monday–Friday)
  - Hour: `hour >= 9 && hour < 17` (`09:00` through `16:59`)
- When inside working hours, calls `next()` and serves the requested page.
- Outside working hours, responds with HTTP `503` and renders `views/closed.ejs` showing the current server day/time and opening hours.
- Static files (`express.static("public")`) are mounted before `workingHours` in `server.js` so `/css/style.css` still loads on the closed screen.

## Project Structure

```text
.
├── middleware/
│   └── workingHours.js
├── public/
│   └── css/
│       └── style.css
├── routes/
│   └── pages.js
├── views/
│   ├── partials/
│   │   ├── footer.ejs
│   │   ├── head.ejs
│   │   └── navbar.ejs
│   ├── 404.ejs
│   ├── closed.ejs
│   ├── contact.ejs
│   ├── home.ejs
│   └── services.ejs
└── server.js
```

## Run Locally

```bash
npm install
npm start
```

Or with auto-reload during development:

```bash
npm run dev
```

The server listens on `process.env.PORT` or `3000` by default (`http://localhost:3000`).
