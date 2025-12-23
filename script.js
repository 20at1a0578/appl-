import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// 🔴 REPLACE THESE WITH YOUR REAL VALUES
const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_KEY = "YOUR_PUBLIC_ANON_KEY";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const tableBody = document.getElementById("tableBody");
const form = document.getElementById("appForm");
const docIdField = document.getElementById("docId");

// LOAD DATA
async function loadData() {
  tableBody.innerHTML = "";

  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .order("id");

  if (error) {
    console.error(error);
    return;
  }

  data.forEach(d => {
    tableBody.innerHTML += `
      <tr>
        <td>${d.name || ""}</td>
        <td>${d.fatherName || ""}</td>
        <td>${d.dob || ""}</td>
        <td>${d.qualification || ""}</td>
        <td>${d.circleDate || ""}</td>
        <td>${d.gender || ""}</td>
        <td>${d.email || ""}</td>
        <td>${d.district || ""}</td>
        <td>${d.phone || ""}</td>
        <td>${d.bridge || ""}</td>
        <td>${d.status || ""}</td>
        <td>
          <button onclick="editData(${d.id})">Edit</button>
          <button onclick="deleteData(${d.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// ADD / UPDATE
form.addEventListener("submit", async e => {
  e.preventDefault();

  const formData = Object.fromEntries(new FormData(form).entries());

  if (docIdField.value) {
    await supabase
      .from("applications")
      .update(formData)
      .eq("id", docIdField.value);
  } else {
    await supabase
      .from("applications")
      .insert([formData]);
  }

  form.reset();
  docIdField.value = "";
  loadData();
});

// DELETE
window.deleteData = async id => {
  if (confirm("Delete this record?")) {
    await supabase.from("applications").delete().eq("id", id);
    loadData();
  }
};

// EDIT
window.editData = async id => {
  const { data } = await supabase
    .from("applications")
    .select("*")
    .eq("id", id)
    .single();

  docIdField.value = id;

  Object.keys(data).forEach(key => {
    const el = document.getElementById(key);
    if (el) el.value = data[key];
  });
};

loadData();
