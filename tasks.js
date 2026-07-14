const taskInput=document.getElementById("taskInput");

const addBtn=document.getElementById("addBtn");

const taskList=document.getElementById("taskList");

const progress=document.getElementById("progress");

const percentage=document.getElementById("percentage");

const searchTask=document.getElementById("searchTask");

loadTasks();

addBtn.onclick=addTask;

searchTask.onkeyup=searchTasks;

function addTask(){

if(taskInput.value.trim()==""){

alert("Enter Task");

return;

}

createTask(taskInput.value,false);

taskInput.value="";

saveTasks();

}

function createTask(text,checked){

const div=document.createElement("div");

div.className="task";

div.innerHTML=`

<label>

<input type="checkbox" class="check" ${checked?"checked":""}>

<span>${text}</span>

</label>

<div>

<button class="editBtn">Edit</button>

<button class="deleteBtn">Delete</button>

</div>

`;

taskList.appendChild(div);

div.querySelector(".check").onchange=function(){

updateProgress();

saveTasks();

}

div.querySelector(".deleteBtn").onclick=function(){

div.remove();

updateProgress();

saveTasks();

}

div.querySelector(".editBtn").onclick=function(){

const span=div.querySelector("span");

const newTask=prompt("Edit Task",span.innerText);

if(newTask){

span.innerText=newTask;

saveTasks();

}

}

updateProgress();

}

function updateProgress(){

const total=document.querySelectorAll(".check").length;

const completed=document.querySelectorAll(".check:checked").length;

const percent=total==0?0:(completed/total)*100;

progress.style.width=percent+"%";

percentage.innerHTML=Math.round(percent)+"%";

}

function saveTasks(){

const tasks=[];

document.querySelectorAll(".task").forEach(task=>{

tasks.push({

name:task.querySelector("span").innerText,

completed:task.querySelector(".check").checked

});

});

localStorage.setItem("tasks",JSON.stringify(tasks));

}

function loadTasks(){

const data=JSON.parse(localStorage.getItem("tasks"))||[];

data.forEach(task=>{

createTask(task.name,task.completed);

});

}

function searchTasks(){

const value=searchTask.value.toLowerCase();

document.querySelectorAll(".task").forEach(task=>{

const text=task.innerText.toLowerCase();

task.style.display=text.includes(value)?"flex":"none";

});

}