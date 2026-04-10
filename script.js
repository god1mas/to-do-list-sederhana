const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateTaskCount() {
  const activeTasks = todos.filter(todo => !todo.completed).length;
  taskCount.textContent = `${activeTasks} tugas`;
}

function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  } else if (currentFilter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `<div class="empty-state">Belum ada tugas di sini.</div>`;
    updateTaskCount();
    return;
  }

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    li.innerHTML = `
      <div class="todo-left">
        <input type="checkbox" ${todo.completed ? "checked" : ""} />
        <span class="todo-text ${todo.completed ? "completed" : ""}">${todo.text}</span>
      </div>
      <div class="todo-actions">
        <button class="action-btn edit-btn">Edit</button>
        <button class="action-btn delete-btn">Hapus</button>
      </div>
    `;

    const checkbox = li.querySelector('input[type="checkbox"]');
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("change", () => toggleTodo(todo.id));
    editBtn.addEventListener("click", () => editTodo(todo.id));
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    todoList.appendChild(li);
  });

  updateTaskCount();
}

function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.unshift(newTodo);
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

function editTodo(id) {
  const todo = todos.find(todo => todo.id === id);
  const newText = prompt("Edit tugas:", todo.text);

  if (newText === null) return;

  const trimmedText = newText.trim();
  if (trimmedText === "") {
    alert("Tugas tidak boleh kosong.");
    return;
  }

  todo.text = trimmedText;
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = todoInput.value.trim();

  if (text === "") {
    alert("Silakan masukkan tugas terlebih dahulu.");
    return;
  }

  addTodo(text);
  todoInput.value = "";
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTodos();
  });
});

clearCompletedBtn.addEventListener("click", clearCompleted);

renderTodos();