function getUsers() {
  let users = localStorage.getItem("users");
  if (users) {
    return JSON.parse(users);
  } else {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

if (document.getElementById("userForm")) {
  document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let users = getUsers();

    let user = {
      id: Date.now(),
      first: document.getElementById("first").value,
      last: document.getElementById("last").value,
      gender: document.getElementById("gender").value,
      age: document.getElementById("age").value
    };

    users.push(user);
    saveUsers(users);

    window.location.href = "list.html";
  });
}

if (document.getElementById("usersTable")) {
  let users = getUsers();
  let table = document.getElementById("usersTable");

  users.forEach(function(user) {
    let row = table.insertRow();

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = user.first;
    cell2.innerHTML = user.last;
    cell3.innerHTML = `<a href="user.html?id=${user.id}">View</a>`;
  });
}

if (document.getElementById("userDetails")) {
  let params = new URLSearchParams(window.location.search);
  let id = params.get("id");

  let users = getUsers();
  let user = users.find(function(u) {
    return u.id == id;
  });

  if (user) {
    document.getElementById("userDetails").innerHTML = `
      <p><strong>First Name:</strong> ${user.first}</p>
      <p><strong>Last Name:</strong> ${user.last}</p>
      <p><strong>Gender:</strong> ${user.gender}</p>
      <p><strong>Age:</strong> ${user.age}</p>
    `;
  } else {
    document.getElementById("userDetails").innerHTML = "<p>User not found.</p>";
  }
}