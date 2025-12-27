async function changePassword() {
  const oldPassword = document.getElementById("oldPassword").value;
  const newPassword = document.getElementById("newPassword").value;

  if (!oldPassword || !newPassword) {
    alert("All fields are required");
    return;
  }

  const res = await fetch(`${API_URL}/auth/change-password/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      old_password: oldPassword,
      new_password: newPassword
    })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error || "Failed to change password");
    return;
  }

  alert("Password changed successfully. Please login again.");
  localStorage.clear();
  window.location.href = "/static/frontend/login.html";
}
