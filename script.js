//your JS code here. If required.
let submitBtn = document.getElementById("submit");
submitBtn.addEventListener("click", submit);

function submit(){
	let name = document.getElementById("username").value;
	let password = document.getElementById("password").value;
	alert(`Logged in as ${name}`);
	
	if (checkbox.checked) {
		localStorage.setItem("name", name);
		localStorage.setItem("password", password);
	} else {
	    localStorage.clear();
	}
}

let userExistBtn = document.getElementById("checkbox");
userExistBtn.addEventListener("click", showLogin);

function showLogin(){
	let userDiv = document.querySelector(".login");
	userDiv.innerHTML = `<button id="existing">Login as existing user</button>`;
	
	let loginBtn = document.getElementById("existing");
	loginBtn.addEventListener("click", store);
}

function store(){
	if(localStorage.getItem("name") != null){
		alert(`Logged in as ${localStorage.getItem("name")}`);
	}
}