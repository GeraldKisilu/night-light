function showMessage() {
  document.getElementById("message").classList.toggle("hidden");
}

function checkPassword() {
  const input = document.getElementById("passwordInput").value;

  if (input === "2429") {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  } else {
    document.getElementById("errorMsg").innerText = "Wrong password 😢";
  }
}