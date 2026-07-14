const saveBtn=document.getElementById("saveBtn");

const themeBtn=document.getElementById("themeBtn");

loadProfile();

saveBtn.onclick=function(){

localStorage.setItem("name",name.value);

localStorage.setItem("college",college.value);

localStorage.setItem("branch",branch.value);

localStorage.setItem("skills",skills.value);

localStorage.setItem("dreamCompany",company.value);

alert("Profile Saved");

}

function loadProfile(){

name.value=localStorage.getItem("name")||"";

college.value=localStorage.getItem("college")||"";

branch.value=localStorage.getItem("branch")||"";

skills.value=localStorage.getItem("skills")||"";

company.value=localStorage.getItem("dreamCompany")||"";

document.getElementById("taskCount").innerHTML=document.querySelectorAll(".task").length||0;

}

themeBtn.onclick=function(){

document.body.classList.toggle("dark");

}