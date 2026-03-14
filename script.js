let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI(){

const list = document.getElementById("list");
list.innerHTML = "";

let balance = 0;

transactions.forEach((t,index)=>{

balance += t.amount;

const li = document.createElement("li");

li.innerHTML =
`${t.text} ₹${t.amount}
<button onclick="deleteTransaction(${index})">X</button>`;

list.appendChild(li);

});

document.getElementById("balance").innerText = balance;

localStorage.setItem("transactions", JSON.stringify(transactions));

}

function addTransaction(){

const text = document.getElementById("text").value;
const amount = Number(document.getElementById("amount").value);

if(text === "" || amount === 0){
alert("Enter valid data");
return;
}

transactions.push({text,amount});

updateUI();

}

function deleteTransaction(index){

transactions.splice(index,1);

updateUI();

}

updateUI();