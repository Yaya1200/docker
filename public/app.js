const form = document.querySelector("#note-form");
const input = document.querySelector("#note-input");
const list = document.querySelector("#notes-list");
const emptyState = document.querySelector("#empty-state");
const dbStatus = document.querySelector("#db-status");
const refreshButton = document.querySelector("#refresh-button");

async function requestJson(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const message = await response.json().catch(() => ({}));
    throw new Error(message.error || "Request failed.");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function renderNotes(notes) {
  list.innerHTML = "";
  emptyState.hidden = notes.length > 0;

  notes.forEach((note) => {
    const item = document.createElement("li");
    item.className = "note";

    const content = document.createElement("div");
    const text = document.createElement("p");
    const createdAt = document.createElement("time");
    const deleteButton = document.createElement("button");

    text.textContent = note.text;
    createdAt.dateTime = note.createdAt;
    createdAt.textContent = new Date(note.createdAt).toLocaleString();
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", async () => {
      await requestJson(`/api/notes/${note._id}`, { method: "DELETE" });
      await loadNotes();
    });

    content.append(text, createdAt);
    item.append(content, deleteButton);
    list.append(item);
  });
}

async function checkHealth() {
  try {
    await requestJson("/api/health");
    dbStatus.textContent = "Database connected";
  } catch (error) {
    dbStatus.textContent = `Database problem: ${error.message}`;
  }
}

async function loadNotes() {
  const notes = await requestJson("/api/notes");
  renderNotes(notes);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  await requestJson("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  input.value = "";
  input.focus();
  await loadNotes();
});

refreshButton.addEventListener("click", loadNotes);

checkHealth();
loadNotes().catch((error) => {
  dbStatus.textContent = `Could not load notes: ${error.message}`;
});
