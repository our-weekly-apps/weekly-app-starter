// Starter example: a tiny list that remembers its items in the browser.
// Replace it with this week's app.

const STORAGE_KEY = "weekly-app-items";

const form = document.getElementById("add-form");
const input = document.getElementById("new-item");
const list = document.getElementById("item-list");

let items = loadItems();

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Saving can fail in private browsing; the app still works for this visit.
  }
}

function render() {
  list.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;
    checkbox.addEventListener("change", () => {
      items[index].done = checkbox.checked;
      saveItems();
      render();
    });

    const text = document.createElement("span");
    text.textContent = item.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "✕";
    del.title = "Delete";
    del.addEventListener("click", () => {
      items.splice(index, 1);
      saveItems();
      render();
    });

    li.append(checkbox, text, del);
    list.append(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  items.push({ text, done: false });
  saveItems();
  render();
  input.value = "";
});

render();
