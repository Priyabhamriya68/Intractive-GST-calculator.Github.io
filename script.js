// Live calculation on typing or GST change
function liveGST() {
    let amount = document.getElementById("amount").value;
    let gst = document.getElementById("gst").value;
    let result = document.getElementById("result");

    if (amount === "") {
        result.innerHTML = "Enter amount to see calculation...";
        return;
    }

    amount = parseFloat(amount);
    gst = parseFloat(gst);

    let gstAmount = (amount * gst) / 100;
    let finalAmount = amount + gstAmount;

    result.innerHTML = `
        GST: ₹${gstAmount.toFixed(2)} <br>
        Total: ₹${finalAmount.toFixed(2)}
    `;
}

// Button click animation effect
function calculateGST() {
    let box = document.getElementById("result");
    
    // flash effect
    box.style.background = "#d9e7ff"; 
    setTimeout(() => { box.style.background = "#f1f5ff"; }, 300);

    // ensure live calculation also runs on button click
    liveGST();
}

