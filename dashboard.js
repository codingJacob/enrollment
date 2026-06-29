let student =
JSON.parse(localStorage.getItem("student"));



if(!student){


window.location.href="login.html";


}




document.getElementById(
"studentName"
).innerHTML =
student.firstname +
" " +
student.lastname;




document.getElementById(
"studentEmail"
).innerHTML =
student.email;



document.getElementById(
"studentNumber"
).innerHTML =
student.id;



document.getElementById(
"studentPhoto"
).src =
student.photo;





if(student.enrolled){


document.getElementById(
"status"
).innerHTML =
"Enrolled";


}






function logout(){


localStorage.removeItem(
"loggedIn"
);


window.location.href =
"login.html";


}