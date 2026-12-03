let users = [];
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
  for (let index = 0; index < users.length; index++) {
    let user = users[index];
    const tableLine = `
        <tr>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
        </tr>
    `;
    tableLines = tableLines + tableLine;
    console.log(user);
  }
  document.getElementById("containerId").innerHTML = tableLines + tableEnd;
};

let handleGrid = () => {
  let grid = `<div class="grid text-center grid-cols-2"> `;
  let gridEnd = `</div>`;

  for (let index = 0; index < users.length; index++) {
    let user = users[index];
    const card = `
        <div class="card card-body">
            <h3>${user.name}</h3>
            <p>${user.phone}</p>
            <p>${user.email}</p>
        </div>
    `;
    grid = grid + card;
  }
  document.getElementById("containerId").innerHTML = grid + gridEnd;
};

const usersAsTable = users.map(
  (user) =>
    `<tr>
    <td>${user.name}</td>
    <td>${user.phone}</td>
    <td>${user.email}</td>
  </tr>`,
);

const fetchUser = () => {
  const result = fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleData(data, "table"));
};
