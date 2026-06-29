const loginForm =
document.getElementById("loginForm");



loginForm.addEventListener("submit",function(e){


e.preventDefault();



let student =
JSON.parse(localStorage.getItem("student"));



let email =
document.getElementById("loginEmail").value;


let password =
document.getElementById("loginPassword").value;





if(!student){


alert(
"No registered account found"
);


return;


}




if(
email === student.email &&
password === student.password

){


localStorage.setItem(
"loggedIn",
"true"
);


window.location.href =
"dashboard.html";


}

else{


alert(
"Invalid email or password"
);


}



});