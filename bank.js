// Logout
function logout() {
    alert("You have been logged out successfully!");
    localStorage.removeItem("currentUser"); // remove logged-in user
    window.location = "./index.html";
}

// Deposit
function depositeMoney() {
    const amountInput = document.getElementById('deposite_amnt').value;
    const amount = Number(amountInput);

    const currentUser = localStorage.getItem("currentUser"); // account number stored at login
    if (!currentUser) {
        alert("No user logged in!");
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid numeric amount");
        return;
    }

    const accountDetails = JSON.parse(localStorage.getItem(currentUser));
    accountDetails.balance += amount;
    localStorage.setItem(currentUser, JSON.stringify(accountDetails));

    alert(`Successfully deposited ₹${amount}. Current balance: ₹${accountDetails.balance}`);
    document.getElementById("balance_amount").innerHTML = `<div style="color:red;font-weight:500">Balance: ₹${accountDetails.balance}</div>`;
}

// Withdraw
function Withdraw() {
    const withdrawInput = document.getElementById('withdraw_amnt').value;
    const withdrawAmount = Math.floor(Number(withdrawInput));

    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        alert("No user logged in!");
        return;
    }

    const accountDetails = JSON.parse(localStorage.getItem(currentUser));

    if (!withdrawAmount || withdrawAmount <= 0) {
        alert("Please enter a valid withdrawal amount");
        return;
    }

    if (withdrawAmount > accountDetails.balance) {
        alert("Insufficient funds!");
        return;
    }

    accountDetails.balance -= withdrawAmount;
    localStorage.setItem(currentUser, JSON.stringify(accountDetails));

    alert(`You have successfully withdrawn ${withdrawAmount}`);
    document.getElementById("Withdraw_amnt").innerHTML = `<div style="font-weight:800">Your Current Balance: ${accountDetails.balance}</div>`;
}
