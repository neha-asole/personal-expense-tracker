// ===============================
// Select Elements
// ===============================

const form = document.getElementById("transaction-form");
const type = document.getElementById("type");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");
const description = document.getElementById("description");

const transactionList = document.getElementById("transaction-list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const filter = document.getElementById("filter");

// ===============================
// Variables
// ===============================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editId = null;

// ===============================
// Save to Local Storage
// ===============================

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// ===============================
// Display Transactions
// ===============================

function displayTransactions(data = transactions) {

    transactionList.innerHTML = "";

    data.forEach((transaction) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.type}</td>
            <td>${transaction.category}</td>
            <td>${transaction.description}</td>
            <td>${transaction.type === "Income"
                ? "+"
                : "-"}$${transaction.amount}</td>

            <td>
                <button class="edit-btn"
                    onclick="editTransaction(${transaction.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>
            </td>
        `;

        transactionList.appendChild(row);

    });

}

// ===============================
// Update Summary Cards
// ===============================

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((item) => {

        if (item.type === "Income") {
            totalIncome += Number(item.amount);
        } else {
            totalExpense += Number(item.amount);
        }

    });

    income.textContent = "$" + totalIncome;
    expense.textContent = "$" + totalExpense;
    balance.textContent = "$" + (totalIncome - totalExpense);

}

// ===============================
// Add Transaction
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const transaction = {

        id: editId || Date.now(),

        type: type.value,

        amount: Number(amount.value),

        category: category.value,

        date: date.value,

        description: description.value

    };

    if (editId) {

        transactions = transactions.map((item) =>
            item.id === editId ? transaction : item
        );

        editId = null;

    } else {

        transactions.push(transaction);

    }

    saveTransactions();

    displayTransactions();

    updateSummary();

    form.reset();

});

// ===============================
// Delete Transaction
// ===============================

function deleteTransaction(id) {

    transactions = transactions.filter((item) => item.id !== id);

    saveTransactions();

    displayTransactions();

    updateSummary();

}

// ===============================
// Edit Transaction
// ===============================

function editTransaction(id) {

    const transaction = transactions.find((item) => item.id === id);

    editId = id;

    type.value = transaction.type;

    amount.value = transaction.amount;

    category.value = transaction.category;

    date.value = transaction.date;

    description.value = transaction.description;

}

// ===============================
// Filter
// ===============================

filter.addEventListener("change", function () {

    if (this.value === "All") {

        displayTransactions();

    } else {

        const filtered = transactions.filter(
            (item) =>
                item.category === this.value &&
                item.type === "Expense"
        );

        displayTransactions(filtered);

    }

});

// ===============================
// Initial Load
// ===============================

displayTransactions();

updateSummary();