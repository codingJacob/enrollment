let student =
JSON.parse(localStorage.getItem("student"));



if(!student.payment){

window.location.href="payment.html";

}



document.getElementById(
"receiptData"
).innerHTML = `


<p>
<b>Receipt Number:</b>
${student.payment.receipt}
</p>


<p>
<b>Name:</b>
${student.firstname}
${student.lastname}
</p>



<p>
<b>Amount:</b>
₱${student.payment.amount}
</p>



<p>
<b>Payment Method:</b>
${student.payment.method}
</p>



<p>
<b>Date:</b>
${student.payment.date}
</p>



<p>
<b>Status:</b>
${student.payment.status}
</p>


`;