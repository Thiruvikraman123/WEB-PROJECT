
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.innerText = tasks[i].name;

        if (tasks[i].completed) {
            span.className = "completed";
            completedCount++;
        }

        let completeBtn = document.createElement("button");

        completeBtn.innerText = "Complete";

        completeBtn.onclick = function() {
            tasks[i].completed = !tasks[i].completed;
            saveTasks();
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            tasks.splice(i, 1);
            saveTasks();
        };

        li.appendChild(span);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    }

    document.getElementById("total").innerText = tasks.length;

    document.getElementById("completed").innerText = completedCount;
}


function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        name: taskName,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    saveTasks();
}


function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}


displayTasks();
