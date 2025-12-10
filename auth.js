function signup() {
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm-password").value;

  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  if (localStorage.getItem(email)) {
    alert("Account already exists. Please sign in.");
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem(email, JSON.stringify(user));
  alert("Account created successfully! Please sign in.");

  window.location.href = "signin.html";
}

function signin() {
  const email = document.getElementById("signin-email").value.trim();
  const password = document.getElementById("signin-password").value;

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  const userData = localStorage.getItem(email);

  if (!userData) {
    alert("No account found. Please sign up.");
    return;
  }

  const user = JSON.parse(userData);

  if (user.password !== password) {
    alert("Incorrect password.");
    return;
  }

  localStorage.setItem("loggedInUser", email);

  alert("Login successful!");
  window.location.href = "index.html"; 
}

function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully!");
  window.location.href = "signin.html";
}
