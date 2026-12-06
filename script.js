//your JS code here. If required.
let submitBtn = document.getElementById("submit");
submitBtn.addEventListener("click", submit);

function submit(){
	let name = document.getElementById("username").value;
	let password = document.getElementById("password").value;
	alert(`Logged in as ${name}`);

	let checkbox = document.getElementById("checkbox");
	
	if (checkbox.checked) {
		localStorage.setItem("name", name);
		localStorage.setItem("password", password);
		showLogin();
	} else {
	    localStorage.clear();
	}
}


function getData(){
	if(localStorage.getItem("name") != null){
		let username = localStorage.getItem("name");
		alert(`Logged in as ${username}`);
	}
}

function showLogin() {
	let userDiv = document.querySelector(".login");

	if(localStorage.getItem("name") != null){
		userDiv.innerHTML = `<button id="existing">Login as existing user</button>`;
	}

	let loginBtn = document.getElementById("existing");
	loginBtn.addEventListener("click", getData);
}

window.onload = function(){
	showLogin();
}