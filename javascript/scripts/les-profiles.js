const handleItems = (items) => {
  console.log("items", items);
  items = items.map(
    ({ id, name, email, phone }) =>
      `
            <div class="card" style="max-width: 320px">
                <img src="https://randomuser.me/api/portraits/men/${id}.jpg" class="card-img-top" alt="${name}" />
                <div class="card-body">
                    <h4 class="card-title">${name}</h4>
                    <p class="card-text">${email}</p>
                    <p class="card-text">${phone}</p>
                    <a href="../profile.html?id=${id}" class="btn-solid theme-primary">View Profile</a>
                </div>
            </div>
        `,
  );
  document.getElementById("profiles").innerHTML = items.join("");
};

const display = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      handleItems(data);
    });
};
