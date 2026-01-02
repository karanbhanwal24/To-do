
let taskInput = document.getElementById("taskInput");
let btn = document.getElementById("btn");
let taskList = document.getElementById("taskList");

document.getElementById("date").textContent = "Today: " + new Date().toLocaleDateString();

function addTask() {
    const tasktext = taskInput.value.trim();

    if (tasktext == "") return;

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-checkbox");

    const span = document.createElement("span");
    span.textContent = tasktext;


    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "grey";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }
    })
    li.appendChild(checkbox);
    li.appendChild(span);
    taskList.appendChild(li);


    taskInput.value = "";
}
btn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});