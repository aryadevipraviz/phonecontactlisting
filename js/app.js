const API_URL = "https://jsonplaceholder.typicode.com/users";

let contacts = [];

async function fetchContacts() {
  try {
    const res = await fetch(API_URL);
    contacts = await res.json();
    displayContacts(contacts);
  } catch (error) {
    alert("Error fetching data");
  }
}

// 🔹 Display contacts
function displayContacts(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach((c, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td class="fw-semibold">${c.name}</td>
    <td>${c.phone}</td>
    <td>
      <button class="btn btn-sm btn-warning me-2" onclick="editContact(${index})">Edit</button>
      <button class="btn btn-sm btn-danger" onclick="deleteContact(${index})">Delete</button>
    </td>
  `;

    list.appendChild(tr);
  });
}

// 🔹 Add contact
function addContact() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || !phone) {
    alert("Enter all fields");
    return;
  }

  contacts.push({ name, phone });
  displayContacts(contacts);

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// 🔹 Delete contact
function deleteContact(index) {
  contacts.splice(index, 1);
  displayContacts(contacts);
}

// 🔹 Edit contact
function editContact(index) {
  const newName = prompt("Enter new name:", contacts[index].name);
  const newPhone = prompt("Enter new phone:", contacts[index].phone);

  if (newName && newPhone) {
    contacts[index].name = newName;
    contacts[index].phone = newPhone;
    displayContacts(contacts);
  }
}

// 🔹 Search contact
function searchContact() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(value) ||
    c.phone.includes(value)
  );

  displayContacts(filtered);
}

// 🔹 Load data on start
fetchContacts();