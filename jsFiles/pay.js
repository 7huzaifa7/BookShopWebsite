function toggleMenu() { // burger icon responsive menu 
    const nav = document.getElementById("navLinks");

    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
    }
}

var form = document.getElementById("paymentForm"); // get element by id first
var messageBox = document.getElementById("messageBox");


form.addEventListener("submit", function (event){ // add the event listener
    event.preventDefault(); // stops auto page refresh

    var card = document.getElementById("cardNumber").value.trim(); // get the elemnt first then remove any accidental spaces around the input
    var expMonth = document.getElementById("expMonth").value.trim();
    var expYear = document.getElementById("expYear").value.trim();
    var cvv = document.getElementById("cvv").value.trim();

    messageBox.style.display = "none";

      // remove spaces/dashes from card for checking
    var cleanCard = card.replace(/[\s-]/g, ""); // reg ex

    //1) must hav 16 digits

    if(cleanCard.length !== 16){
        showMessage("Card number must have atleast 16 digits", "error");
        return;
    }

    //2 Mastercard must start with 51-55

    if(!/^5[1-5]/.test(cleanCard)){
        showMessage(" MasterCard must start with a 51, 52, 53, 54 or 55", "error");
        return;

    }


    // 3) CVV 3 or 4 digits
    if(cvv.length < 3 || cvv.length >4 ){
        showMessage(" CVV must be 3  or 4 digits", "error");
        return;
    }

    //4) Not expired
    var month = parseInt(expMonth, 10); // turn str to int
    var year = parseInt(expYear, 10);

     if (isNaN(month) || month < 1 || month > 12) {
        showMessage("Expiry month must be between 1 and 12.", "error");
        return;
     }

     var now = new Date(); // get current LIVE date
     var currentYear = now.getFullYear();
     var currentMonth = now.getMonth() + 1 ; // js gets current year and month

     if (isNaN(year) || year < currentYear || (year === currentYear && month < currentMonth)) {
        showMessage("Card is expired.", "error");
        return;
    }
      // send to server
      sendToServer(cleanCard, year, month, cvv);


})

function showMessage(text, type){
    messageBox.textContent = text;
    messageBox.className = "messageBox " + type; // messageBox errors go here
    messageBox.style.display = "block";
}

function sendToServer(cardNumber, year, month, cvv) { // send the input to the server in this order/list
    var data = {
        master_card: Number(cardNumber),
        exp_year: year,
        exp_month: month,
        cvv_code: cvv
    };

    fetch("https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard", { // mmu server
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(function (response) {
        if (!response.ok) { // check if server response is negative if it is then :
            throw new Error("Server error: " + response.status);
        }
        return response.json();
    })
    .then(function (result) {
        // show success message from server
        showMessage(result.message || "Thank you for your payment.", "success");

        // move to success page automatically
        let last4 = cardNumber.slice(-4);

       localStorage.setItem("last4", last4); //stores the last 4 digits of the card  in the JS property
        window.location.href = "../htmlFiles/success.html";
    })

    .catch(function (error) { // if theres a error catch it and then output this messsage:
        console.log(error);
        showMessage("There was a problem with your payment. Please try again .", "error");
    });
     

}