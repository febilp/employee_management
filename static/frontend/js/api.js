// Base API URL (backend)
const API_URL = "http://127.0.0.1:8000/api";

// Return headers with JWT token
function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    "Authorization": token ? `Bearer ${token}` : ""
  };
}


async function apiGet(url) {
  const res = await fetch(url, {
    headers: authHeaders()
  });
  return res.json();
}


async function apiPost(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}


async function apiDelete(url) {
  return fetch(url, {
    method: "DELETE",
    headers: authHeaders()
  });
}
