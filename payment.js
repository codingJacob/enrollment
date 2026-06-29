let student =
JSON.parse(localStorage.getItem("student"));



if(!student){

window.location.href="login.html";

}




const proof =
document.getElementById("proof");


const preview =
document.getElementById("proofPreview");





proof.addEventListener(
"change",
function(){


let file=this.files[0];


if(file){


let reader=new FileReader();


reader.onload=function(e){


preview.src=e.target.result;


preview.style.display="block";


}



reader.readAsDataURL(file);


}



});







const form =
document.getElementById("paymentForm");





form.addEventListener(
"submit",
function(e){


e.preventDefault();




let payment = {


receipt:
"REC-" + Math.floor(Math.random()*999999),


amount:
document.getElementById("amount").value,


method:
document.getElementById("method").value,


date:
new Date().toLocaleDateString(),


status:
"Verified",


proof:
preview.src



};






student.payment =
payment;





localStorage.setItem(
"student",
JSON.stringify(student)
);





alert(
"Payment Successful!"
);



window.location.href =
"receipt.html";



});