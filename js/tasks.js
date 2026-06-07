function toggleTask(taskId, taskText) {
    let task = document.getElementById(taskId);

    let newStatus;
    if (localStorage.getItem(taskId) === "completed") {
        task.innerText = "[ ] " + taskText;
        localStorage.setItem(taskId, "uncompleted");
        newStatus = "uncompleted";
    } else {
        task.innerText = "[x] " + taskText;
        localStorage.setItem(taskId, "completed");
        newStatus = "completed";
    }

    // Track task status toggle
    if (typeof pendo !== "undefined") {
        let totalCompleted = 0;
        for (let i = 1; i <= 3; i++) {
            if (localStorage.getItem("task" + i) === "completed") {
                totalCompleted++;
            }
        }
        pendo.track("task_status_toggled", {
            taskId: taskId,
            taskText: taskText,
            newStatus: newStatus,
            totalCompletedTasks: totalCompleted
        });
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
