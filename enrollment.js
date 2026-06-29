const form =
document.getElementById("enrollForm");



let student =
JSON.parse(localStorage.getItem("student"));




if(!student){

window.location.href="login.html";

}







form.addEventListener(
"submit",
function(e){


e.preventDefault();





let enrollment = {



course:
document.getElementById("course").value,


year:
document.getElementById("year").value,


semester:
document.getElementById("semester").value,


schoolyear:
document.getElementById("schoolyear").value,


date:
new Date().toLocaleDateString(),


status:
"Pending Payment"


};






student.enrollment =
enrollment;



student.enrolled =
true;




localStorage.setItem(
"student",
JSON.stringify(student)
);






alert(
"Enrollment Submitted Successfully!"
);




window.location.href =
"payment.html";



});