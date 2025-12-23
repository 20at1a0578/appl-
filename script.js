import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabaseUrl = "YOUR_SUPABASE_URL";
const supabaseKey = "YOUR_SUPABASE_ANON_KEY";
const supabase = createClient(supabaseUrl, supabaseKey);

const tableBody = document.getElementById("tableBody");
const form = document.getElementById("appForm");
const docIdField = document.getElementById("docId");

// Load all applications
async function loadData() {
    tableBody.innerHTML = "";
    const { data, error } = await supabase.from('applications').select().order('id');
    if(error) return console.error(error);

    data.forEach(d => {
        tableBody.innerHTML += `
        <tr>
            <td>${d.name}</td><td>${d.fatherName}</td><td>${d.dob}</td><td>${d.qualification}</td>
            <td>${d.circleDate}</td><td>${d.gender}</td><td>${d.email}</td><td>${d.district}</td>
            <td>${d.phone}</td><td>${d.bridge}</td><td>${d.status}</td>
            <td>
                <button onclick="editData(${d.id})">Edit</button>
                <button onclick="deleteData(${d.id})">Delete</button>
            </td>
        </tr>`;
    });
}

// Add / Update
form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if(docIdField.value) {
        await supabase.from('applications').update(data).eq('id', docIdField.value);
        docIdField.value = "";
    } else {
        await supabase.from('applications').insert([data]);
    }

    form.reset();
    loadData();
});

// Delete
window.deleteData = async id => {
    if(confirm("Delete this record?")) {
        await supabase.from('applications').delete().eq('id', id);
        loadData();
    }
}

// Edit
window.editData = async id => {
    const { data } = await supabase.from('applications').select().eq('id', id).single();
    docIdField.value = id;
    Object.keys(data).forEach(k => {
        if(document.getElementById(k)) document.getElementById(k).value = data[k];
    });
}

loadData();
