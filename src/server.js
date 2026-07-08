const path = require("path");
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017";
const dbName = process.env.MONGO_DB || "notes_app";

let notes;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", async (_req, res) => {
  try {
    await notes.estimatedDocumentCount();
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/notes", async (_req, res) => {
  const savedNotes = await notes
    .find()
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();

  res.json(savedNotes);
});

app.post("/api/notes", async (req, res) => {
  const text = String(req.body.text || "").trim();

  if (!text) {
    res.status(400).json({ error: "Note text is required." });
    return;
  }

  const note = {
    text,
    createdAt: new Date()
  };

  const result = await notes.insertOne(note);
  res.status(201).json({ ...note, _id: result.insertedId });
});

app.delete("/api/notes/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    res.status(400).json({ error: "Invalid note id." });
    return;
  }

  const result = await notes.deleteOne({ _id: new ObjectId(req.params.id) });

  if (!result.deletedCount) {
    res.status(404).json({ error: "Note not found." });
    return;
  }

  res.status(204).send();
});

async function start() {
  const client = new MongoClient(mongoUrl);
  await client.connect();

  const db = client.db(dbName);
  notes = db.collection("notes");
  await notes.createIndex({ createdAt: -1 });

  app.listen(port, () => {
    console.log(`App running on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start app:", error);
  process.exit(1);
});
