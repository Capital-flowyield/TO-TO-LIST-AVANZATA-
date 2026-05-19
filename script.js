// STATE
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

let darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;


// ELEMENTI HTML
const input = document.getElementById("taskInput");

const addButton = document.getElementById("addButton");

const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");

const themeToggle = document.getElementById("themeToggle");


// DARK MODE INIZIALE
if (darkMode) {
    document.body.classList.add("light");
}


// SALVA TASK
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// SALVA TEMA
function saveTheme() {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
}


// AGGIUNGI TASK
function addTask() {

    const taskText = input.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    input.value = "";
}


// ELIMINA TASK
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    renderTasks();
}


// COMPLETA TASK
function toggleTask(id) {

    tasks.forEach(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

    });

    saveTasks();

    renderTasks();
}


// RENDER TASK
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [];

    
    // FILTRI
    if (currentFilter === "all") {
        filteredTasks = tasks;
    }

    else if (currentFilter === "active") {

        filteredTasks = tasks.filter(function(task) {
            return task.completed === false;
        });

    }

    else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function(task) {
            return task.completed === true;
        });

    }


    // RENDER
    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.classList.add("task-item");


        // SINISTRA
        const leftDiv = document.createElement("div");

        leftDiv.classList.add("task-left");


        // CHECKBOX
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });


        // TESTO
        const span = document.createElement("span");

        span.textContent = task.text;

        span.classList.add("task-text");

        if (task.completed) {
            span.classList.add("completed");
        }


        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Elimina";

        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });


        // APPEND
        leftDiv.appendChild(checkbox);

        leftDiv.appendChild(span);

        li.appendChild(leftDiv);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}


// EVENTO ADD TASK
addButton.addEventListener("click", addTask);


// EVENTO ENTER
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// EVENTI FILTRI
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});


// DARK MODE
themeToggle.addEventListener("click", function() {

    darkMode = !darkMode;

    document.body.classList.toggle("light");

    saveTheme();

});


// PRIMO RENDER
renderTasks();