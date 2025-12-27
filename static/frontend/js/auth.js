async function login() {
  const res = await fetch(`${API_URL}/auth/login/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  const data = await res.json();
  if (data.access) {
    localStorage.setItem("token", data.access);
    location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}

async function register() {
  await fetch(`${API_URL}/auth/register/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: username.value,
      email: email.value,
      first_name: first_name.value,
      last_name: last_name.value,
      password: password.value
    })
  });

  alert("Registered successfully");
  location.href = "login.html";
}
