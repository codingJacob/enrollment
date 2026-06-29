document
.getElementById("adminLogin")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let user =
document.getElementById("adminUser").value;


let pass =
document.getElementById("adminPass").value;




// demo admin account

if(
user==="admin" &&
pass==="admin123"

){


localStorage.setItem(
"admin",
"true"
);


window.location.href =
"admin.html";


}

else{


alert(
"Invalid Admin Account"
);


}


});