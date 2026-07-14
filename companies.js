const company=document.getElementById("company");

const role=document.getElementById("role");

const status=document.getElementById("status");

const addCompany=document.getElementById("addCompany");

const companyList=document.getElementById("companyList");

loadCompanies();

addCompany.onclick=function(){

if(company.value==""||role.value==""){

alert("Fill all fields");

return;

}

createCompany(

company.value,

role.value,

status.value

);

saveCompanies();

company.value="";

role.value="";

}

function createCompany(name,job,state){

const div=document.createElement("div");

div.className="company";

div.innerHTML=`

<div>

<h3>${name}</h3>

<p>${job}</p>

<b>${state}</b>

</div>

<button class="delete">

Delete

</button>

`;

companyList.appendChild(div);

div.querySelector(".delete").onclick=function(){

div.remove();

saveCompanies();

}

}

function saveCompanies(){

const companies=[];

document.querySelectorAll(".company").forEach(c=>{

companies.push({

name:c.querySelector("h3").innerText,

role:c.querySelector("p").innerText,

status:c.querySelector("b").innerText

});

});

localStorage.setItem("companies",JSON.stringify(companies));

}

function loadCompanies(){

const data=JSON.parse(localStorage.getItem("companies"))||[];

data.forEach(c=>{

createCompany(

c.name,

c.role,

c.status

);

});

}