// each time random order number generates function
function generateOrderNumber() {
    let randomNum = Math.floor(1000000 + Math.random() * 9000000);
    return "ORD-" + randomNum;
}

document.addEventListener("DOMContentLoaded", function () {

    // SHOW ORDER NUMBER
    document.getElementById("orderNumber").textContent = generateOrderNumber();

    // SHOW LAST 4 DIGITS
    let last4 = localStorage.getItem("last4");

    if (last4) {
        document.getElementById("cardLast4").textContent = "**** **** **** " + last4;
    }
});
