const form = document.getElementById("loginForm");
const togglePassword = document.getElementById("toggle-password"); 
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", function () {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;

  if (passwordInput.type === "password") {
    togglePassword.innerHTML = '<i class="fa-regular fa-eye"></i>';
  } else {
    togglePassword.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  }
});

  
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;

    const authData = JSON.parse(localStorage.getItem("auth"));

    if (authData) {
      if (name === authData.username && password === authData.password) {
        alert("Successfully logged in.");
        window.location.href = "/src/home/home.html"; 
      } else {
        alert("Incorrect username or password.");
      }
    }
  });

  

