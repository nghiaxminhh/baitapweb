function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let message = document.getElementById("message");

    if(user === "dmn" && pass ==="12341234"){
        message.style.color = "green";
        message.textContent = "Welcome to world of JavaScript";
    }
    else{
        message.style.color = "red";
        message.textContent = "Invalid Username or password."
    }
}

function resetForm() {
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("remember").checked = false;
}