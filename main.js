const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList")
const message = document.getElementById("message")

addBtn.addEventListener("click", function() {
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        message.innerText = "⚠️ please enter a task";
    return;
    }

    message.innerText = "";

    const li = document.createElement("li");
    li.innerText = taskText;

    li.addEventListener("click", function() {
        li.classList.toggle("completed")
    })

    taskList.classList.add("active")

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.addEventListener("click", function() {
        taskList.removeChild(li);

    if(taskList.children.length === 0) {
        taskList.classList.remove("active")
    }
    })

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
})