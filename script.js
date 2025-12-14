// Select elements
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTask");
const searchBox = document.getElementById("searchBox");
const taskList = document.getElementById("taskList");

// Tasks Array
let tasks = [];

// Add Task Event
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

// Add Task Function
function addTask() {
  const taskText = taskInput.value.trim();
  const date = taskDate.value;
  const priority = taskPriority.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
    date: date,
    priority: priority
  };

  tasks.push(task);
  renderTasks();
  taskInput.value = "";
  taskDate.value = "";
  taskPriority.value = "Low";
}

// Render Tasks Function
function renderTasks() {
  taskList.innerHTML = "";

  const filterText = searchBox.value.toLowerCase();

  tasks
    .filter(task => task.text.toLowerCase().includes(filterText))
    .forEach(task => {
      const li = document.createElement("li");
      li.className = "task-item";
      
      const priorityClass =
        task.priority === "High"
          ? "high-priority"
          : task.priority === "Medium"
          ? "medium-priority"
          : "low-priority";

      li.innerHTML = `
        <input type="checkbox" class="task-check" ${
          task.completed ? "checked" : ""
        } onclick="toggleTask(${task.id})">

        <span class="task-text ${
          task.completed ? "completed" : ""
        }">${task.text}</span>

        <span class="task-date">${task.date || "No Date"}</span>

        <span class="priority-badge ${priorityClass}">${task.priority}</span>

        <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
      `;

      // 🔥 Animation Fix
      li.style.animation = "none";
      setTimeout(() => {
        li.style.animation = "";
      }, 10);

      taskList.appendChild(li);
    });
}

// Search Event
searchBox.addEventListener("input", renderTasks);

// Toggle Status
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

renderTasks();
