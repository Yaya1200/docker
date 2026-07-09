# Notes App

A tiny website with:

- Node.js and Express backend
- Static HTML, CSS, and browser JavaScript frontend
- MongoDB database

## Run Locally

Add your MongoDB settings to `.env`:

```env
MONGO_URL=mongodb://localhost:27017
PORT=3000
DB_NAME=notes_app
```

If you are using local MongoDB, start it first. Then install dependencies and start the app:

```powershell
npm.cmd install
npm.cmd run dev
```

The `.cmd` form avoids PowerShell execution-policy issues with `npm.ps1`.

Open:

```text
http://localhost:3000
```

## Environment Variables

- `PORT`: web server port, defaults to `3000`
- `MONGO_URL`: MongoDB connection URL, defaults to `mongodb://localhost:27017`
- `DB_NAME`: database name, defaults to `notes_app`

The npm scripts load `.env` automatically when it exists.
