document.getElementById("date").innerHTML = new Date().toDateString();

// Tasks
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
document.getElementById("taskCount").innerHTML =
tasks.length + " Completed";

// Companies
const companies = JSON.parse(localStorage.getItem("companies")) || [];
document.getElementById("companyCount").innerHTML =
companies.length + " Applied";

// Resume Checklist
const resume = JSON.parse(localStorage.getItem("resumeChecklist")) || [];

let completed = resume.filter(item => item).length;

let percent = resume.length == 0 ? 0 :
Math.round((completed / resume.length) * 100);

document.getElementById("resumeStatus").innerHTML =
percent + "% Completed";

// Overall Progress
const progress = document.getElementById("progress");
const percentage = document.getElementById("percentage");

let overall = Math.round((percent + (tasks.length * 10)) / 2);

if (overall > 100) overall = 100;

progress.style.width = overall + "%";
percentage.innerHTML = overall + "%";