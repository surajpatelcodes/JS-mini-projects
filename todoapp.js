// ===== Task Class =====
class Task {
  constructor(title) {
    this.id = Task.generateId();
    this.title = title;
    this.isCompleted = false;
  }

  toggleComplete() {
    this.isCompleted = !this.isCompleted;
  }

  edit(newTitle) {
    this.title = newTitle;
  }

  delete() {
    // Handled by TodoApp
  }

  static generateId() {
    return Date.now() + Math.random().toString(16).slice(2);
  }
}

// ===== TodoApp Class =====
class TodoApp {
  constructor() {
    this.tasks = [];
    this.listEl = document.getElementById("todo-list");
    this.form = document.getElementById("todo-form");
    this.input = document.getElementById("todo-input");

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.addTask(this.input.value);
      this.input.value = "";
    });
  }

  addTask(title) {
    const task = new Task(title);
    this.tasks.push(task);
    this.render();
    
  }

  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.toggleComplete();
      this.render();
    }
  }

  editTask(id, newTitle) { 
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.edit(newTitle);
      this.render();
    }
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.render();
  }

  render() {
    this.listEl.innerHTML = "";
    this.tasks.forEach((task) => {
      const li = document.createElement("li");
      if (task.isCompleted) li.classList.add("completed");

      const titleSpan = document.createElement("span");
      titleSpan.textContent = task.title;
      titleSpan.className = "title";

      const actions = document.createElement("div");
      actions.className = "actions";

      const toggleBtn = document.createElement("button");
      toggleBtn.textContent = task.isCompleted ? "Undo" : "Done";
      toggleBtn.onclick = () => this.toggleTask(task.id);

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = () => {
        const newTitle = prompt("Edit task:", task.title);
        if (newTitle) this.editTask(task.id, newTitle);
      };

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.onclick = () => this.deleteTask(task.id);

      actions.append(toggleBtn, editBtn, delBtn);
      li.append(titleSpan, actions);
      this.listEl.appendChild(li);
    });
  }
}

// Start the app
const app = new TodoApp();
