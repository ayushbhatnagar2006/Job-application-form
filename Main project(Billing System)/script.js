let currentUser = { username: "Admin", role: "admin" };

let bills = JSON.parse(localStorage.getItem("bills")) || [];
let counter = bills.length ? Math.max(...bills.map(b => b.id)) : 0;

/* LOGIN */
function login(){
let e = document.getElementById("email").value;
let p = document.getElementById("password").value;

if(!e || !p){
alert("Fill all");
return;
}

localStorage.setItem("token","ok");

document.getElementById("loginPage").style.display="none";
document.getElementById("dashboard").style.display="block";

render();
}

function fillAdmin(){
document.getElementById("email").value="admin@test.com";
document.getElementById("password").value="1234";
}

function fillUser(){
document.getElementById("email").value="user@test.com";
document.getElementById("password").value="1234";
}

/* LOGOUT */
function logout(){
localStorage.removeItem("token");
location.reload();
}

/* BILLING */
function save(){
localStorage.setItem("bills", JSON.stringify(bills));
}

function addBill(){
let c=document.getElementById("customer").value;
let p=document.getElementById("product").value;
let a=document.getElementById("amount").value;

if(!c||!p||!a) return alert("Fill all");

counter++;

bills.push({
id:counter,
customer:c,
product:p,
amount:Number(a)
});

save();
render();
}

function editBill(id){
let b = bills.find(x => x.id == id);

let c = prompt("Customer", b.customer);
let p = prompt("Product", b.product);
let a = prompt("Amount", b.amount);

b.customer=c;
b.product=p;
b.amount=Number(a);

save();
render();
}

function deleteBill(id){
bills = bills.filter(b => b.id != id);
save();
render();
}

function searchBill(k){
k = k.toLowerCase();

render(
bills.filter(b =>
b.customer.toLowerCase().includes(k) ||
b.product.toLowerCase().includes(k)
)
);
}

/* RENDER */
function render(data = bills){

let table = document.getElementById("billTable");
table.innerHTML = "";

let total = 0;

data.forEach(b => {
total += b.amount;

table.innerHTML += `
<tr>
<td>${b.id}</td>
<td>${b.customer}</td>
<td>${b.product}</td>
<td>₹${b.amount}</td>
<td>
<button class="edit" onclick="editBill(${b.id})">Edit</button>
<button class="delete" onclick="deleteBill(${b.id})">Delete</button>
</td>
</tr>`;
});

document.getElementById("totalBills").innerText = data.length;
document.getElementById("revenue").innerText = "₹" + total;
document.getElementById("report").innerHTML =
`Total Bills: ${data.length}<br>Total Revenue: ₹${total}`;
}

/* AUTO LOGIN CHECK */
if(localStorage.getItem("token")){
document.getElementById("loginPage").style.display="none";
document.getElementById("dashboard").style.display="block";
render();
}