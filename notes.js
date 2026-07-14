const notes=document.getElementById("notes");

const saveBtn=document.getElementById("saveBtn");

const clearBtn=document.getElementById("clearBtn");

const time=document.getElementById("time");

loadNotes();

saveBtn.onclick=function(){

localStorage.setItem("notes",notes.value);

const today=new Date();

time.innerHTML="Last Saved : "+today.toLocaleString();

localStorage.setItem("time",time.innerHTML);

alert("Notes Saved Successfully");

}

clearBtn.onclick=function(){

if(confirm("Delete all notes?")){

notes.value="";

localStorage.removeItem("notes");

localStorage.removeItem("time");

time.innerHTML="";

}

}

function loadNotes(){

notes.value=localStorage.getItem("notes")||"";

time.innerHTML=localStorage.getItem("time")||"";

}