async function loadProfile() {
  const res = await fetch(`${API_URL}/auth/profile/`, {
    headers: authHeaders()
  });

  if (!res.ok) {
    alert("Failed to load profile");
    return;
  }

  const user = await res.json();

  document.getElementById("username").innerText = user.username;
  document.getElementById("email").innerText = user.email;
  document.getElementById("first_name").innerText = user.first_name || "-";
  document.getElementById("last_name").innerText = user.last_name || "-";
  document.getElementById("status").innerText =
    user.is_active ? "Active" : "Inactive";
  document.getElementById("date_joined").innerText =
    new Date(user.date_joined).toLocaleDateString();
}

document.addEventListener("DOMContentLoaded", loadProfile);
