const form =
document.getElementById("registerForm");


form.addEventListener("submit",function(e){

e.preventDefault();



let student={


id:
"STU-" + Math.floor(Math.random()*100000),


firstname:
document.getElementById("firstname").value,


lastname:
document.getElementById("lastname").value,


email:
document.getElementById("email").value,


contact:
document.getElementById("contact").value,


password:
document.getElementById("password").value,


photo:"",


enrolled:false


};




localStorage.setItem(
"student",
JSON.stringify(student)
);



alert(
"Registration Successful!"
);



window.location.href="login.html";


});