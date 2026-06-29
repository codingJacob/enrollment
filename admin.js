let admin =
localStorage.getItem("admin");


if(!admin){

window.location.href =
"admin-login.html";

}




let student =
JSON.parse(localStorage.getItem("student"));



let table =
document.getElementById(
"studentTable"
);




function displayStudent(data){


if(!data)
return;



let row =
table.insertRow();



row.innerHTML = `


<td>
${data.id}
</td>


<td>
${data.firstname}
${data.lastname}
</td>



<td>

${
data.enrollment
?
data.enrollment.course
:
"Not Enrolled"
}

</td>



<td>

${
data.payment
?
data.payment.status
:
"No Payment"
}


</td>



<td>


<button onclick="deleteStudent()">

Delete

</button>


</td>


`;



}



displayStudent(student);







function deleteStudent(){


if(
confirm("Delete student record?")
){


localStorage.removeItem(
"student"
);


location.reload();


}


}






document
.getElementById("search")
.addEventListener(
"keyup",
function(){


let value =
this.value.toLowerCase();



let name =
student.firstname +
" " +
student.lastname;



if(
!name.toLowerCase()
.includes(value)

){


table.style.display="none";

}


else{


table.style.display="table";


}


});