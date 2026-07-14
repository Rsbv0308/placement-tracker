const checks=document.querySelectorAll(".resumeCheck");

const progress=document.getElementById("progress");

const percentage=document.getElementById("percentage");

loadChecklist();

checks.forEach(check=>{

check.onchange=function(){

updateProgress();

saveChecklist();

}

});

function updateProgress(){

const total=checks.length;

const completed=document.querySelectorAll(".resumeCheck:checked").length;

const value=(completed/total)*100;

progress.style.width=value+"%";

percentage.innerHTML=Math.round(value)+"% Completed";

}

function saveChecklist(){

const data=[];

checks.forEach(check=>{

data.push(check.checked);

});

localStorage.setItem("resumeChecklist",JSON.stringify(data));

}

function loadChecklist(){

const saved=JSON.parse(localStorage.getItem("resumeChecklist"));

if(saved){

checks.forEach((check,index)=>{

check.checked=saved[index];

});

}

updateProgress();

}