# Coding Gyan — Beginner-friendly project structure

Coding Gyan is a full-stack learning platform. The project is split into separate files so you can edit the website without searching through one very large HTML file.

## Folder structure

```text
cg_work/
├── server.js              # Backend: APIs, login, database, payments, admin checks
├── package.json           # Node.js dependencies and start scripts
├── render.yaml            # Render deployment configuration
├── .env.example           # Names of environment variables (no real secrets)
├── public/
│   ├── index.html         # Page structure and visible sections
│   ├── styles.css         # All website design, colours and responsive layout
│   ├── js/
│   │   ├── app.js         # Frontend behaviour and API calls
│   │   └── quiz-data.js   # Quiz chapters, questions, options and explanations
│   ├── logo.png
│   ├── founder-pramod.webp
│   ├── upi-payment-qr.jpg
│   ├── certificate-sample.png
│   ├── manifest.webmanifest
│   └── sw.js
└── README.md
```

## Which file should I edit?

| What you want to change | File |
|---|---|
| Page headings, text, sections and HTML layout | `public/index.html` |
| Colours, fonts, buttons, cards and mobile layout | `public/styles.css` |
| Quiz chapter names, MCQs, correct answers and explanations | `public/js/quiz-data.js` |
| Login, navigation, course behaviour, payment UI and API calls | `public/js/app.js` |
| Login/security, database, course APIs, payment verification and admin APIs | `server.js` |
| Dependencies and start commands | `package.json` |
| Render environment variable names | `.env.example` |

## How to edit a quiz question

Open `public/js/quiz-data.js`. A question looks like this:

```js
{
  q: "Which data structure follows FIFO?",
  o: ["Stack", "Queue", "Tree", "Graph"],
  a: 1,
  why: "A queue follows First In, First Out."
}
```

- `q` is the question.
- `o` contains four options.
- `a` is the correct option's zero-based position: 0, 1, 2 or 3.
- `why` is the explanation shown with the answer.

When adding a new quiz chapter, copy an existing chapter object and give it a unique key. Keep the `title`, `minutes` and `items` fields. Add a matching quiz card in `public/index.html` using the chapter key in `startQuiz('your-key')`.

## Run locally

1. Install Node.js 22 LTS.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and fill in local development values.
5. Run `npm start`.
6. Open `http://localhost:3000`.

Do not commit `.env` or paste secret values into screenshots, chat, or GitHub. Production secrets belong in Render → your service → Environment.

## Deployment

Push the updated project files to the same GitHub repository connected to Render. If automatic deploy is enabled, Render will deploy the commit. Otherwise use Manual Deploy in Render.

## Important

- `index.html` loads `styles.css`, then `js/quiz-data.js`, then `js/app.js`. Keep this order.
- The frontend files are served from the `public` folder.
- Never put database passwords, JWT secrets, payment secret keys or AI API keys in frontend JavaScript.
- UPI proof must be checked by an admin before a paid course is unlocked.
