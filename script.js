// HASH PASSWORD (SHA-256)

	async function hashPassword(password){

	const encoder = new TextEncoder();
	const data = encoder.encode(password);
	const hashBuffer = await crypto.subtle.digest('SHA-256', data);

	const hashArray = Array.from(new Uint8Array(hashBuffer));
	return hashArray.map(b => b.toString(16).padStart(2,'0')).join('');

	}



// REGISTER

	async function register(){

	let name=document.getElementById("name").value;
	let username=document.getElementById("username").value;
	let password=document.getElementById("password").value;
	let deposit=Number(document.getElementById("deposit").value);

     if(name=="" || username=="" || password==""){

      alert("Please fill all fields");
   return;

  }

   let hashed = await hashPassword(password);

   let account={
   name:name,
   username:username,
   password:hashed,
   balance:deposit,
   transactions:["Account created with ₹"+deposit]
  };

  localStorage.setItem(username,JSON.stringify(account));

  alert("Account Created Successfully");

  window.location="index.html";

 }



// LOGIN

async function login(){

let user=document.getElementById("loginUser").value;
let pass=document.getElementById("loginPass").value;

let data=localStorage.getItem(user);

if(!data){

document.getElementById("msg").innerText="User not found";
return;

}

let account=JSON.parse(data);

let hashed=await hashPassword(pass);

if(hashed===account.password){

sessionStorage.setItem("activeUser",user);

window.location="dashboard.html";

}else{

document.getElementById("msg").innerText="Invalid password";

}

}



// GET USER

function getUser(){

let user=sessionStorage.getItem("activeUser");

return JSON.parse(localStorage.getItem(user));

}



// UPDATE USER

function updateUser(data){

localStorage.setItem(data.username,JSON.stringify(data));

}



// DISPLAY USER NAME

if(document.getElementById("displayUser")){

let user=getUser();

document.getElementById("displayUser").innerText=user.name;

}



// SHOW BALANCE

function showBalance(){

let user=getUser();

document.getElementById("output").innerHTML="<h3>Current Balance: Rs."+user.balance+"</h3>";

}



// DEPOSIT

function depositMoney(){

let amount=Number(prompt("Enter deposit amount"));

let user=getUser();

if(amount<=0){

alert("Invalid amount");
return;

}

user.balance+=amount;

user.transactions.push("Deposited "+amount);

updateUser(user);

alert("Deposit Successful");

showBalance();

}



// TRANSFER

function transferMoney(){

let receiver=prompt("Enter receiver username");

let amount=Number(prompt("Enter transfer amount"));

let user=getUser();

if(amount>user.balance){

alert("Insufficient Balance");
return;

}

user.balance-=amount;

user.transactions.push("Transferred "+amount+" to "+receiver);

updateUser(user);

alert("Transfer Successful");

showBalance();

}



// TRANSACTION HISTORY

function showTransactions(){

let user=getUser();

let html="<table><tr><th>Transaction History</th></tr>";

user.transactions.forEach(t=>{

html+="<tr><td>"+t+"</td></tr>";

});

html+="</table>";

document.getElementById("output").innerHTML=html;

}



// LOGOUT

function logout(){

sessionStorage.removeItem("activeUser");

window.location="index.html";

}