let student =
JSON.parse(localStorage.getItem("student"));



if(!student){

window.location.href="login.html";

}



document.getElementById(
"idPhoto"
).src =
student.photo;




document.getElementById(
"idName"
).innerHTML =
student.firstname +
" " +
student.lastname;




document.getElementById(
"idNumber"
).innerHTML =
student.id;






if(student.enrollment){


document.getElementById(
"idCourse"
).innerHTML =
student.enrollment.course;



document.getElementById(
"idYear"
).innerHTML =
student.enrollment.year;


}