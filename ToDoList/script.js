const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = function(){
    loadTasks();
};

function addTask(){

    if(taskInput.value === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskInput.value}</span>

        <div class="task-buttons">
            <button class="complete-btn" onclick="completeTask(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>
    `;

    taskList.appendChild(li);

    saveTasks();

    taskInput.value = "";
}

function completeTask(button){
    button.parentElement.parentElement.classList.toggle("completed");
    saveTasks();
}

function deleteTask(button){
    button.parentElement.parentElement.remove();
    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks(){
    taskList.innerHTML = localStorage.getItem("tasks") || "";
}