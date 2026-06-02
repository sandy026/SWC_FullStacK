const userGrid = document.querySelector("#userGrid");
const loadingState = document.querySelector("#loadingState");
const reloadUsersButton = document.querySelector("#reloadUsers");

const mockUsers = [
  { name: "Aarav Sharma", email: "aarav.sharma@example.com", role: "Product Manager", city: "Mumbai", status: "Active" },
  { name: "Neha Patel", email: "neha.patel@example.com", role: "Frontend Engineer", city: "Ahmedabad", status: "Active" },
  { name: "Kabir Singh", email: "kabir.singh@example.com", role: "Data Analyst", city: "Delhi", status: "Active" },
  { name: "Riya Mehta", email: "riya.mehta@example.com", role: "UX Designer", city: "Bengaluru", status: "Active" },
  { name: "Imran Khan", email: "imran.khan@example.com", role: "Support Lead", city: "Hyderabad", status: "Active" },
  { name: "Ananya Rao", email: "ananya.rao@example.com", role: "Marketing Lead", city: "Pune", status: "Active" }
];

function mockFetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUsers);
    }, 900);
  });
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function renderUsers(users) {
  const fragment = document.createDocumentFragment();

  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "user-card";
    card.innerHTML = `
      <div class="avatar">${getInitials(user.name)}</div>
      <div>
        <h2>${user.name}</h2>
        <a href="mailto:${user.email}">${user.email}</a>
        <div class="detail-list">
          <span><strong>Role:</strong> ${user.role}</span>
          <span><strong>City:</strong> ${user.city}</span>
        </div>
        <span class="badge">${user.status}</span>
      </div>
    `;
    fragment.appendChild(card);
  });

  userGrid.textContent = "";
  userGrid.appendChild(fragment);
}

async function loadUsers() {
  userGrid.textContent = "";
  loadingState.hidden = false;
  reloadUsersButton.disabled = true;

  const users = await mockFetchUsers();
  renderUsers(users);

  loadingState.hidden = true;
  reloadUsersButton.disabled = false;
}

reloadUsersButton.addEventListener("click", loadUsers);

loadUsers();
