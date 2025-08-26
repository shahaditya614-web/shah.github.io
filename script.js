function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  // Demo credentials
  if(username === "aditya" && password === "12345") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("portfolio").style.display = "block";
  } else {
    errorMsg.textContent = "❌ Invalid Username or Password!";
  }
}

function logout() {
  document.getElementById("portfolio").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
}
