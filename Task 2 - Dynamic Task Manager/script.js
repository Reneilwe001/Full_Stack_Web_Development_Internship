let tasks = [];
let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    taskCount.textContent = `Total Tasks: ${filteredTasks.length}`;

    if (filteredTasks.length === 0) {
        taskList.textContent = "No tasks to display.";
        return;
    }

    filteredTasks.forEach(function(task) {
        const taskItem = document.createElement("div");
        taskItem.classList.add("task-item");

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        
        taskItem.innerHTML = `
            <h3>${task.title}</h3>
            <div class="task-details">
                <span class="category-badge ${task.category.toLowerCase()}">
                    ${task.category}
                </span>
                <span class="status-badge ${task.completed ? "completed" : "active"}">
                    ${task.completed ? "Completed" : "Active"}
                </span>
            </div>
            <p>Due date: ${task.dueDate}</p>
            <button type="button" onclick="toggleTask(${task.id})">
                ${task.completed ? "Mark Active" : "Complete"}
            </button>
            <button type="button" onclick="editTask(${task.id})">
                Edit
            </button>
            <button type="button" onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(taskItem);
    });
}

function toggleTask(taskId) {
    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (task) {
        task.completed = !task.completed;

        saveTasks();
        displayTasks();
    }
}

function deleteTask(taskId) {
    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    saveTasks();
    displayTasks();
}

function editTask(taskId) {
    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (task) {
        const newTitle = prompt("Update task name:", task.title);

        if (newTitle === null || newTitle.trim() === "") {
            return;
        }

        const newCategory = prompt(
            "Update category (Work, Personal, or Study):",
            task.category
        );

        if (newCategory === null) {
            return;
        }

        const validCategories = ["Work", "Personal", "Study"];

        if (!validCategories.includes(
            newCategory.trim().toLowerCase().replace(/^./, char => char.toUpperCase())
        )) {
            alert("Please enter Work, Personal, or Study.");
            return;
        }

        const newDueDate = prompt("Update due date (YYYY-MM-DD):", task.dueDate);

        if (newDueDate === null || newDueDate.trim() === "") {
            return;
        }

        task.title = newTitle.trim();
        task.category = newCategory.trim().toLowerCase().replace(/^./, char => char.toUpperCase());
        task.dueDate = newDueDate.trim();

        saveTasks();
        displayTasks();
    }
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task name.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        category: taskCategory.value,
        dueDate: taskDate.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

loadTasks();
displayTasks();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});
