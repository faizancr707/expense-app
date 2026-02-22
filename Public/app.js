// started with dom manipulation

const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = null;

// create a function and run it
function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;

    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-white/80 p-4 rounded-xl shadow-md";

    li.innerHTML = `
      <div>
        <p class="font-semibold text-gray-800">${expense.title}</p>
        <p class="text-sm text-gray-500">${expense.category}</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="font-bold text-lg text-purple-700">₹${expense.amount}</span>
        
        <button 
          data-index="${index}"
          class="edit-btn bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition">
          Edit
        </button>

        <button 
          data-index="${index}"
          class="delete-btn bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition">
          ✕
        </button>
      </div>
    `;

    expenseList.appendChild(li);
  });

  totalDisplay.textContent = total;
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

//add update expenses
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!title || !amount || !category) return;

  if (editIndex === null) {
    // through it we will add more
    expenses.push({ title, amount, category });
  } else {
    //  through this we wil edit
    expenses[editIndex] = { title, amount, category };
    editIndex = null;
  }

  form.reset();
  renderExpenses();
});

//  wee addinf event for click
expenseList.addEventListener("click", function (e) {
  const index = e.target.getAttribute("data-index");

  if (e.target.classList.contains("delete-btn")) {
    expenses.splice(index, 1);
    renderExpenses();
  }

  if (e.target.classList.contains("edit-btn")) {
    const expense = expenses[index];

    titleInput.value = expense.title;
    amountInput.value = expense.amount;
    categoryInput.value = expense.category;

    editIndex = index;
  }
});

// initial load
renderExpenses();