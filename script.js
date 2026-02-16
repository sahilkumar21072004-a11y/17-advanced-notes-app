const input = document.getElementById("noteInput");
const container = document.getElementById("notesContainer");
const search = document.getElementById("search");

/* Load notes */
let notes = JSON.parse(localStorage.getItem("notes")) || [];
renderNotes();

/* Add Note */
function addNote() {
  if (input.value.trim() === "") return;

  notes.push(input.value);
  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";
  renderNotes();
}

/* Render Notes */
function renderNotes(filter = "") {
  container.innerHTML = "";

  notes
    .filter(n => n.toLowerCase().includes(filter.toLowerCase()))
    .forEach((note, i) => {
      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
        ${note}
        <button onclick="deleteNote(${i})">X</button>
      `;
      container.appendChild(div);
    });
}

/* Delete Note */
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes(search.value);
}

/* Search */
search.addEventListener("input", e => {
  renderNotes(e.target.value);
});

/* Theme toggle */
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

function toggleTheme() {
  document.body.classList.toggle("light");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
}