# Notes App

A tiny website with:

- Node.js and Express backend
- Static HTML, CSS, and browser JavaScript frontend
- MongoDB database

## Run Locally

Start MongoDB locally first. By default the app connects to:

```text
mongodb://localhost:27017
```

Then install dependencies and start the app:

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
- `MONGO_DB`: database name, defaults to `notes_app`
