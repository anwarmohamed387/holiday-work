const $ = id => document.getElementById(id);
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem("tasks")) || []; } catch {}
let filter = "all";

function render() {
  const done = tasks.filter(t => t.done).length;
  const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  $("percent").textContent = percent + "%";
  $("bar").value = percent;
  $("summary").textContent = `${done} of ${tasks.length} tasks completed`;
  $("count").textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

  const shown = tasks.filter(t => filter === "all" || t.done === (filter === "completed"));
  $("list").innerHTML = "";
  if (!shown.length) {
    const li = document.createElement("li");
    li.textContent = tasks.length ? "No tasks in this view." : "No tasks yet. Add your first task above.";
    $("list").append(li);
  }
  shown.forEach(task => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; save(); };

    const text = document.createElement("span");
    text.textContent = task.text;

    const tag = document.createElement("small");
    tag.textContent = task.category;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks = tasks.filter(t => t !== task); save(); };

    li.append(box, text, tag, del);
    $("list").append(li);
  });
}

function save() {
  try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch {}
  render();
}

$("form").onsubmit = e => {
  e.preventDefault();
  const text = $("text").value.trim();
  if (!text) return;
  tasks.push({ text, category: $("category").value, done: false });
  $("text").value = "";
  save();
};

document.querySelectorAll("[data-filter]").forEach(button => {
  button.onclick = () => {
    filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b === button));
    render();
  };
});

$("clear").onclick = () => { tasks = tasks.filter(t => !t.done); save(); };

render();