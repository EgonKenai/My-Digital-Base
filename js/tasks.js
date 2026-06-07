function toggleTask(taskId, taskText) {
    let task = document.getElementById(taskId);

    if (localStorage.getItem(taskId) === "completed") {
        task.innerText = "[ ] " + taskText;
        localStorage.setItem(taskId, "uncompleted");
    } else {
        task.innerText = "[x] " + taskText;
        localStorage.setItem(taskId, "completed");
    }
}

function loadTasks() {
    if (localStorage.getItem("task1") === "completed") {
        document.getElementById("task1").innerText = "[x] Learn JavaScript";
    }

    if (localStorage.getItem("task2") === "completed") {
        document.getElementById("task2").innerText = "[x] Build Website";
    }

    if (localStorage.getItem("task3") === "completed") {
        document.getElementById("task3").innerText = "[x] Learn Debugging";
    }
}

loadTasks();
