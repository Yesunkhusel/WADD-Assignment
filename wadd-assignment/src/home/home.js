const authData = JSON.parse(localStorage.getItem("auth"));

if (authData) {
  document.getElementById("username").textContent = authData.username;
  document.getElementById("logout").addEventListener("click", () => {
    window.location.href = "/src/login/login.html";
  });
}