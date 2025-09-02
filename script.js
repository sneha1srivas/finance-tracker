// Navigation switching
const navDashboard = document.getElementById("nav-dashboard");
const navTransactions = document.getElementById("nav-transactions");
const navSettings = document.getElementById("nav-settings");

const dashboardSection = document.getElementById("dashboard-section");
const transactionsSection = document.getElementById("transactions-section");
const settingsSection = document.getElementById("settings-section");

function showSection(section) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  section.classList.add("active");

  document.querySelectorAll(".sidebar nav a").forEach(a => a.classList.remove("active"));
}

navDashboard.addEventListener("click", () => {
  showSection(dashboardSection);
  navDashboard.classList.add("active");
});

navTransactions.addEventListener("click", () => {
  showSection(transactionsSection);
  navTransactions.classList.add("active");
});

navSettings.addEventListener("click", () => {
  showSection(settingsSection);
  navSettings.classList.add("active");
});

// Transactions
const transactionForm = document.getElementById("transaction-form");
const transactionsTableBody = document.querySelector("#transactions-table tbody");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function renderTransactions() {
  transactionsTableBody.innerHTML = "";
  transactions.forEach((t, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.date}</td>
      <td>${t.category}</td>
      <td>${t.amount}</td>
      <td><button onclick="deleteTransaction(${index})">Delete</button></td>
    `;
    transactionsTableBody.appendChild(row);
  });
}

transactionForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const amount = document.getElementById("amount").value;

  transactions.push({ date, category, amount });
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
  transactionForm.reset();
});

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
}

renderTransactions();
