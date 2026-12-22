const typeSelect = document.getElementById("transaction-type");
const amountInput = document.getElementById("amount");
const feeDisplay = document.getElementById("fee-display");
const totalDisplay = document.getElementById("total-display");
const receiverDisplay = document.getElementById("receiver-display");
function getSendFee(amount) {
    if (amount <= 100) return 0;
    if (amount <= 500) return 7;
    if (amount <= 1000) return 13;
    if (amount <= 1500) return 23;
    if (amount <= 2500) return 33;
    if (amount <= 3500) return 53;
    if (amount <= 5000) return 57;
    if (amount <= 7500) return 78;
    if (amount <= 10000) return 90;
    if (amount <= 15000) return 100;
    if (amount <= 20000) return 105;
    if (amount <= 25000) return 108;
    return null;
}
function getWithdrawFee(amount) {
    if (amount < 50) return null;
    if (amount <= 100) return 11;
    if (amount <= 2500) return 29;
    if (amount <= 3500) return 52;
    if (amount <= 5000) return 69;
    if (amount <= 7500) return 87;
    if (amount <= 10000) return 115;
    if (amount <= 15000) return 167;
    if (amount <= 20000) return 185;
    if (amount <= 35000) return 197;
    if (amount <= 50000) return 278;
    if (amount <= 250000) return 309;
    return null;}
    function calculate() {
  const amount = Number(amountInput.value);
  const type = typeSelect.value;

  if (!amount || amount <= 0) {
    feeDisplay.textContent = "KES 0";
    totalDisplay.textContent = "KES 0";
    receiverDisplay.textContent = "KES 0";
    return;
  }

  let fee = 0;

  if (type === "withdraw") {
    fee = getWithdrawFee(amount);
  } else {
    fee = getSendFee(amount);
  }

  if (fee === null) {
    feeDisplay.textContent = "Invalid amount";
    totalDisplay.textContent = "-";
    receiverDisplay.textContent = "-";
    return;
  }

  const totalNeeded = amount + fee;
  const receiverGets = amount;

  feeDisplay.textContent = `KES ${fee.toLocaleString()}`;
  totalDisplay.textContent = `KES ${totalNeeded.toLocaleString()}`;
  receiverDisplay.textContent = `KES ${receiverGets.toLocaleString()}`;
}

amountInput.addEventListener("input", calculate);
typeSelect.addEventListener("change", calculate);
calculate(); 
