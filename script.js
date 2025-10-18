document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filter = document.getElementById("filter");

  // Load todos from localStorage
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  renderTodos(todos);

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    const date = dateInput.value;

    if (text === "" || date === "") {
      alert("Please fill in both task and date!");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text,
      date,
      completed: false,
    };

    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));

    todoInput.value = "";
    dateInput.value = "";

    renderTodos(todos);
  });

  todoList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const id = e.target.parentElement.dataset.id;
      todos = todos.filter((todo) => todo.id != id);
      localStorage.setItem("todos", JSON.stringify(todos));
      renderTodos(todos);
    } else if (e.target.classList.contains("todo-text")) {
      const id = e.target.parentElement.dataset.id;
      todos = todos.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo
      );
      localStorage.setItem("todos", JSON.stringify(todos));
      renderTodos(todos);
    }
  });

  filter.addEventListener("change", () => {
    renderTodos(todos);
  });

  function renderTodos(todoItems) {
    todoList.innerHTML = "";
    const filtered = todoItems.filter((todo) => {
      if (filter.value === "completed") return todo.completed;
      if (filter.value === "uncompleted") return !todo.completed;
      return true;
    });

    filtered.forEach((todo) => {
      const li = document.createElement("li");
      li.classList.add("todo-item");
      if (todo.completed) li.classList.add("completed");
      li.dataset.id = todo.id;

      li.innerHTML = `
        <span class="todo-text">${todo.text}</span>
        <span class="date">${todo.date}</span>
        <button class="delete-btn">Delete</button>
      `;
      todoList.appendChild(li);
    });
  }
});
