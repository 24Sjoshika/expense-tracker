let expenses = [];
let chart;

function addExpense() {
    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);

    if (title === "" || amount <= 0) {
        alert("Enter valid details!");
        return;
    }

    expenses.push({ title, amount });
    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    updateList();
    updateTotal();
    updateChart();
}

function updateList() {
    let list = document.getElementById("expense-list");
    list.innerHTML = "";

    expenses.forEach((expense, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${expense.title} - ₹${expense.amount} 
                        <button onclick="removeExpense(${index})">X</button>`;
        list.appendChild(li);
    });
}

function removeExpense(index) {
    expenses.splice(index, 1);
    updateList();
    updateTotal();
    updateChart();
}

function updateTotal() {
    let total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    document.getElementById("total").innerText = total;
}

function updateChart() {
    let ctx = document.getElementById("expenseChart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: expenses.map(exp => exp.title),
            datasets: [{
                data: expenses.map(exp => exp.amount)
            }]
        }
    });
}
