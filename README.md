# gmc-working-hours

Express.js web application with three pages (`Home`, `Our Services`, `Contact us`) and custom middleware that restricts access to working hours (Monday to Friday, 09:00 to 17:00).

## Stack

- Node.js
- Express
- EJS templates
- Plain CSS (`public/css/style.css`)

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

Then open `http://localhost:3000`.
