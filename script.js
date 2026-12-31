const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const filterInput = document.getElementById("filter-category");
const addBtn = document.getElementById("add-btn");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

filterInput.addEventListener("change", renderExpenses);

function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  if (expenses.length === 0) {
    expenseList.innerHTML = "<li>No expenses yet. Add your first one above.</li>";
  }

  expenses.forEach(function (expense, index) {
  if (filterInput.value !== "All" && expense.category !== filterInput.value) {
    return;
  }

  total = total + expense.amount;

    const li = document.createElement("li");
    li.innerHTML =
      "<span><strong>" + expense.name + "</strong> (" + expense.category + ")<br>KSh " + expense.amount.toLocaleString() + "</span>";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
      expenses.splice(index, 1);
      saveExpenses();
      renderExpenses();
    });

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  });

  totalDisplay.textContent = "KSh " + total.toLocaleString();
}

function addExpense() {
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (name === "" || amount <= 0) {
    alert("Please enter an expense name and amount above 0.");
    return;
  }

  expenses.push({ name: name, amount: amount, category: category });
  saveExpenses();
  renderExpenses();

  nameInput.value = "";
  amountInput.value = "";
  nameInput.focus();
}

addBtn.addEventListener("click", addExpense);

amountInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addExpense();
  }
});

renderExpenses();