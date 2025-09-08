const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const passwordConfirmInput = document.getElementById("password-confirm");

const togglePassword = document.getElementById("toggle-password");
const togglePasswordConfirm = document.getElementById("toggle-password-confirm");

togglePassword.addEventListener("click", function () {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;

  if (passwordInput.type === "password") {
    togglePassword.innerHTML = '<i class="fa-regular fa-eye"></i>';
  } else {
    togglePassword.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  }
});

togglePasswordConfirm.addEventListener("click", function () {
  const type = passwordConfirmInput.type === "password" ? "text" : "password";
  passwordConfirmInput.type = type;

  if (passwordConfirmInput.type === "password") {
    togglePasswordConfirm.innerHTML = '<i class="fa-regular fa-eye"></i>';
  } else {
    togglePasswordConfirm.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value;
  const password = passwordInput.value;
  const passwordConfirm = passwordConfirmInput.value;

  if (password !== passwordConfirm) {
    alert("Passwords do not match.");
    return;
  }
  const auth = {
    username: name,
    password: password
  };

  if (name && password) {
    localStorage.setItem("auth", JSON.stringify(auth));
    alert("Successfully signed in.");
    window.location.href = "/index.html";
  } else {
    alert("Please enter user name and password.");
  }
});
