let users = [];
let currentView = "table";

const sortKeys = {
  Nom: (user) => user.name,
  Phone: (user) => user.phone,
  Email: (user) => user.email,
};

const getVisibleUsers = () => {
  const searchValue = document.getElementById("recherche").value.toLowerCase();
  const searchValueCount = document.getElementById("recherche").value.length;
  const sortValue = document.getElementById("sortFilter").value;
  const getKey = sortKeys[sortValue] ?? sortKeys.Nom;

  let filteredUsers =
    searchValueCount >= 3
      ? users.filter((user) => user.name.toLowerCase().includes(searchValue))
      : users;

  return filteredUsers.sort((a, b) => getKey(a).localeCompare(getKey(b)));
};

const render = () => {
  if (currentView === "grid") {
    handleGrid();
  } else {
    handleTable();
  }
};

const handleResponse = (response) => {
  return response.json();
};

const handleData = (data, displayOption) => {
  users = data;
  if (displayOption === "table") {
    handleTable();
  } else if (displayOption === "grid") {
    handleGrid();
  }
};

const handleTable = () => {
  let tableLines = `
    <table class="table table-striped">
        <thead>
          <th>Nom</th>
          <th>Telephone</th>
          <th>Email</th>
        </thead>
        <tbody id="users-body">
  `;
  let tableEnd = `</tbody></table>`;
  currentView = "table";
  let userTable = getVisibleUsers().map(
    (user) =>
      `<tr>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
        </tr>`,
  );

  tableLines = tableLines + userTable.join("");
  document.getElementById("containerId").innerHTML = tableLines + tableEnd;
};

let handleGrid = () => {
  let grid = `<div class="grid text-center grid-cols-2"> `;
  let gridEnd = `</div>`;
  currentView = "grid";

  let userGrid = getVisibleUsers().map(
    (user) =>
      `<div class="card card-body">
            <h3>${user.name}</h3>
            <p>${user.phone}</p>
            <p>${user.email}</p>
        </div>`,
  );

  grid = grid + userGrid.join("");
  //   }
  document.getElementById("containerId").innerHTML = grid + gridEnd;
};

let filter = () => {
  let searchInput = document.getElementById("recherche");
  let searchValue = searchInput.value;
};

const fetchUser = () => {
  const result = fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleData(data, "table"));
};
