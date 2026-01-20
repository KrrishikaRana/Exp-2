let balance = 1000;

function updateBalance() {
    document.getElementById("balance").innerText = balance;
}

function addHistory(message) {
    let li = document.createElement("li");
    li.innerText = message;
    document.getElementById("history").appendChild(li);
}

function deposit() {
    let amt = Number(document.getElementById("amount").value);

    if (amt > 0) {
        balance += amt;
        updateBalance();
        addHistory("Deposited ₹" + amt);
    }
}

function withdraw() {
    let amt = Number(document.getElementById("amount").value);

    if (amt <= balance && amt > 0) {
        balance -= amt;
        updateBalance();
        addHistory("Withdrawn ₹" + amt);
    } else {
        alert("Insufficient Balance");
    }
}
