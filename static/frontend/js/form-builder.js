let fields = [];
let dragIndex = null;

/* ---------------- ADD FIELD ---------------- */
function addField() {
  const label = document.getElementById("fieldLabel").value;
  const type = document.getElementById("fieldType").value;
  const required = document.getElementById("fieldRequired").checked;

  if (!label) {
    alert("Field label is required");
    return;
  }

  fields.push({
    label: label,
    field_type: type,
    required: required,
    order: fields.length + 1
  });

  renderFields();

  fieldLabel.value = "";
  fieldRequired.checked = false;
}

/* ---------------- RENDER FIELDS ---------------- */
function renderFields() {
  const ul = document.getElementById("fields");
  ul.innerHTML = "";

  fields.forEach((f, index) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.textContent = `${index + 1}. ${f.label} (${f.field_type}) ${f.required ? "[Required]" : ""}`;

    li.ondragstart = () => dragIndex = index;
    li.ondrop = () => dropField(index);
    li.ondragover = e => e.preventDefault();

    ul.appendChild(li);
  });
}

/* ---------------- DRAG & DROP ---------------- */
function dropField(dropIndex) {
  const temp = fields[dragIndex];
  fields.splice(dragIndex, 1);
  fields.splice(dropIndex, 0, temp);

  // fix order after drag
  fields.forEach((f, i) => f.order = i + 1);
  renderFields();
}

/* ---------------- SUBMIT FORM ---------------- */
async function submitForm() {
  console.log("submitForm loaded");

  const name = document.getElementById("formName").value;
  const description = document.getElementById("formDescription").value;

  if (!name || fields.length === 0) {
    alert("Form name and at least one field are required");
    return;
  }

  const payload = {
    name: name,
    description: description,
    fields: fields
  };

  const res = await fetch(`${API_URL}/forms/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    alert("Form created successfully");
    fields = [];
    renderFields();
    loadForms();
  } else {
    const err = await res.json();
    alert(JSON.stringify(err));
  }
}

/* ---------------- LOAD FORMS ---------------- */
async function loadForms() {
  const res = await fetch(`${API_URL}/forms/`, { headers: authHeaders() });
  const forms = await res.json();

  const formSelect = document.getElementById("formSelect");
  formSelect.innerHTML = "";

  forms.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.name;
    formSelect.appendChild(opt);
  });

  formSelect.onchange = () =>
    renderEmployeeForm(forms.find(f => f.id == formSelect.value));
}

/* ---------------- RENDER EMPLOYEE FORM ---------------- */
function renderEmployeeForm(form) {
  const container = document.getElementById("employeeForm");
  container.innerHTML = "";

  if (!form) return;

  form.fields.forEach(f => {
    const input = document.createElement("input");
    input.placeholder = f.label;
    input.dataset.label = f.label;
    input.type = f.field_type;
    container.appendChild(input);
  });
}

loadForms();

