const company=document.getElementById("company");

const role=document.getElementById("role");

const date=document.getElementById("date");

const saveBtn=document.getElementById("saveBtn");

const days=document.getElementById("days");

const prep=document.querySelectorAll(".prep");

loadData();

saveBtn.onclick=function(){

localStorage.setItem("company",company.value);

localStorage.setItem("role",role.value);

localStorage.setItem("interviewDate",date.value);

calculateDays();

}

prep.forEach((item,index)=>{

item.onchange=function(){

saveChecklist();

}

});

function calculateDays(){

if(date.value==="") return;

const today=new Date();

const interview=new Date(date.value);

const diff=interview-today;

const left=Math.ceil(diff/(1000*60*60*24));

days.innerHTML="⏳ "+left+" Days Remaining";

}

function saveChecklist(){

const data=[];

prep.forEach(item=>{

data.push(item.checked);

});

localStorage.setItem("prep",JSON.stringify(data));

}

function loadData(){

company.value=localStorage.getItem("company")||"";

role.value=localStorage.getItem("role")||"";

date.value=localStorage.getItem("interviewDate")||"";

calculateDays();

const data=JSON.parse(localStorage.getItem("prep"))||[];

prep.forEach((item,index)=>{

item.checked=data[index];

});

}