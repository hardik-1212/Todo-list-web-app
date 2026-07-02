const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task-info">
            <h3>${task}</h3>
            <p>Date: ${date || "Not Set"} | Time: ${time || "Not Set"}</p>
        </div>

        <div class="actions">
            <button class="complete-btn">✔ Complete</button>
            <button class="edit-btn">✏ Edit</button>
            <button class="delete-btn">🗑 Delete</button>
        </div>
    `;

    taskList.appendChild(li);

    // Clear Inputs
    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    // Complete Task
    const completeBtn = li.querySelector(".complete-btn");

    completeBtn.addEventListener("click", function () {

        li.querySelector(".task-info").classList.toggle("completed");

        if (completeBtn.innerText === "✔ Complete") {
            completeBtn.innerText = "Undo";
        } else {
            completeBtn.innerText = "✔ Complete";
        }

    });

    // Edit Task
    const editBtn = li.querySelector(".edit-btn");

    editBtn.addEventListener("click", function () {

        const heading = li.querySelector("h3");

        const newTask = prompt("Edit Task", heading.innerText);

        if (newTask !== null && newTask.trim() !== "") {
            heading.innerText = newTask;
        }

    });

    // Delete Task
    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {

        if (confirm("Are you sure you want to delete this task?")) {
            li.remove();
        }

    });

});