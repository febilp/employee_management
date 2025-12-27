let editingEmployeeId = null;

/* ========== CREATE / UPDATE EMPLOYEE ========== */
async function saveEmployee() {
  const inputs = document.querySelectorAll("#employeeForm input");
  const data = {};

  inputs.forEach(i => data[i.dataset.label] = i.value);

  let url = `${API_URL}/employees/`;
  let method = "POST";

  if (editingEmployeeId) {
    url = `${API_URL}/employees/${editingEmployeeId}/`;
    method = "PUT";
  }

  const res = await fetch(url, {
    method,
    headers: authHeaders(),
    body: JSON.stringify({
      form: document.getElementById("formSelect").value,
      data
    })
  });

  if (!res.ok) {
    alert("Save failed");
    return;
  }

  alert(editingEmployeeId ? "Employee updated" : "Employee created");
  editingEmployeeId = null;
  document.getElementById("saveBtn").innerText = "Save Employee";
  inputs.forEach(i => i.value = "");

  loadEmployees();
}

/* ========== LOAD EMPLOYEES ========== */
async function loadEmployees() {
  const res = await fetch(`${API_URL}/employees/`, {
    headers: authHeaders()
  });
  const employees = await res.json();

  renderEmployeeTable(employees);
  populateSearchFields(employees);

  editingEmployeeId = null;
  document.getElementById("saveBtn").innerText = "Save Employee";
}

/* ========== RENDER TABLE ========== */
function renderEmployeeTable(employees) {
  const thead = document.querySelector("#employeeTable thead");
  const tbody = document.querySelector("#employeeTable tbody");

  thead.innerHTML = "";
  tbody.innerHTML = "";

  if (!employees.length) {
    tbody.innerHTML = "<tr><td>No employees</td></tr>";
    return;
  }

  const headers = Object.keys(employees[0].data)
    .filter(k => k.toLowerCase() !== "password");

  let headerRow = "<tr>";
  headers.forEach(h => headerRow += `<th>${h}</th>`);
  headerRow += "<th>Actions</th></tr>";
  thead.innerHTML = headerRow;

  employees.forEach(emp => {
    let row = "<tr>";
    headers.forEach(h => row += `<td>${emp.data[h] ?? ""}</td>`);
    row += `
      <td>
        <button onclick="editEmployee(${emp.id})">Edit</button>
        <button onclick="deleteEmployee(${emp.id})">Delete</button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

/* ========== EDIT EMPLOYEE ========== */
function editEmployee(id) {
  editingEmployeeId = id;

  const row = [...document.querySelectorAll("#employeeTable tbody tr")]
    .find(r => r.querySelector(`button[onclick="editEmployee(${id})"]`));

  if (!row) return;

  const inputs = document.querySelectorAll("#employeeForm input");
  inputs.forEach((input, i) => input.value = row.children[i].innerText);

  document.getElementById("saveBtn").innerText = "Update Employee";
}

/* ========== DELETE ========== */
async function deleteEmployee(id) {
  if (!confirm("Delete employee?")) return;

  await fetch(`${API_URL}/employees/${id}/`, {
    method: "DELETE",
    headers: authHeaders()
  });

  loadEmployees();
}

/* ========== SEARCH ========== */
async function searchEmployee() {
  const field = document.getElementById("searchField").value;
  const value = document.getElementById("searchValue").value;

  if (!field || !value) return;

  const res = await fetch(
    `${API_URL}/employees/?field=${field}&value=${value}`,
    { headers: authHeaders() }
  );

  const employees = await res.json();
  renderEmployeeTable(employees);
}

/* ========== SEARCH FIELD DROPDOWN ========== */
function populateSearchFields(employees) {
  const select = document.getElementById("searchField");
  select.innerHTML = `<option value="">-- Select Field --</option>`;

  if (!employees.length) return;

  Object.keys(employees[0].data)
    .filter(k => k.toLowerCase() !== "password")
    .forEach(k => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = k;
      select.appendChild(opt);
    });
}

/* INIT */
document.addEventListener("DOMContentLoaded", loadEmployees);
