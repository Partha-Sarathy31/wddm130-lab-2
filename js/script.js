let purchaseCount    = 0;
let totalTicketsSold = 0;
let regTicketsSold   = 0;
let stuTicketsSold   = 0;
let vipTicketsSold   = 0;
let grandTotal       = 0.00;

// Prices
const PRICES = {
    REG: 12.50,
    STU: 9.00,
    VIP: 25.00
};

// Show or Hide Errors
function showError(msg) {
    let errorArea = document.getElementById("errorArea");
    errorArea.textContent = msg;
    errorArea.classList.remove("hidden");
}
 
function clearError() {
    let errorArea = document.getElementById("errorArea");
    errorArea.textContent = "";
    errorArea.classList.add("hidden");
}

// JavaScript Program Requirements

// A. Validation Using Conditions and Loops
function validateInputs(typeRaw, qtyRaw) {
 
    let valid = false;
    let type  = "";
    let qty   = 0;
    let attempts = 0;

    while (!valid && attempts < 1) {
        attempts++;
 
        // Ticket type 
        type = typeRaw.trim().toUpperCase();
 
        if (type !== "REG" && type !== "STU" && type !== "VIP") {
            showError("Invalid ticket type. Please enter REG, STU, or VIP.");
            return null;
        }
 
        // Quantity 
        qty = Number(qtyRaw);
 
        if (qtyRaw.trim() === "" || isNaN(qty)) {
            showError("Quantity must be a number.");
            return null;
        }
 
        if (!Number.isInteger(qty) || qty < 1) {
            showError("Quantity must be a whole number of 1 or more.");
            return null;
        }
 
        valid = true;
    }
 
    clearError();
    return { type, qty };
}
 
// B. Purchase Calculations
function calculatePurchase(type, qty, promo) {
 
    let price    = PRICES[type];
    let subtotal = price * qty;
    let discount = 0;
    let vipFee   = 0;
    let promoAmt = 0;
 
    // Apply 10% Discout if the Quantity is more than "5"
    if (qty >= 5) {
        discount = subtotal * 0.10;
    }
 
    // Add VIP Service fee of $5.00 if the VIP Ticket quantity is more than 2
    if (type === "VIP" && qty >= 2) {
        vipFee = 5.00;
    }
 
    // Promo Code SAVE5, if this comes, apply 5% discount before Tax Calculation
    if (promo.trim().toUpperCase() === "SAVE5") {
        promoAmt = 5.00;
    }
 
    // Pre-tax total (cannot go below $0)
    let preTax = subtotal - discount + vipFee - promoAmt;
    if (preTax < 0) preTax = 0;
 
    // Apply 13% tax after calculation
    let tax   = preTax * 0.13;
    let total = preTax + tax;
 
    return { price, subtotal, discount, vipFee, promoAmt, preTax, tax, total };
}

// Build Receipt
function buildReceiptHTML(type, qty, calc, purchaseNum) {
 
    let typeLabel = type + " Ticket" + (qty > 1 ? "s" : "");
 
    let html = `
        <p class="receipt-num">Purchase #${purchaseNum}</p>
        <table class="receipt-table">
            <thead>
                <tr><th colspan="2">Receipt</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>${typeLabel}</td>
                    <td>${qty} x $${calc.price.toFixed(2)}</td>
                </tr>
                <tr>
                    <td>Sub Total</td>
                    <td>$${calc.subtotal.toFixed(2)}</td>
                </tr>`;
 
    if (calc.discount > 0) {
        html += `<tr class="deduction">
                    <td>Bulk Discount (10%)</td>
                    <td>-$${calc.discount.toFixed(2)}</td>
                </tr>`;
    }
 
    if (calc.vipFee > 0) {
        html += `<tr>
                    <td>VIP Service Fee</td>
                    <td>+$${calc.vipFee.toFixed(2)}</td>
                </tr>`;
    }
 
    if (calc.promoAmt > 0) {
        html += `<tr class="deduction">
                    <td>Promo (SAVE5)</td>
                    <td>-$${calc.promoAmt.toFixed(2)}</td>
                </tr>`;
    }
 
    html += `
                <tr>
                    <td>Subtotal after Discounts/Promos</td>
                    <td>$${calc.preTax.toFixed(2)}</td>
                </tr>
                <tr>
                    <td>Taxes (13%)</td>
                    <td>$${calc.tax.toFixed(2)}</td>
                </tr>
                <tr class="total-row">
                    <td>Total</td>
                    <td>$${calc.total.toFixed(2)}</td>
                </tr>
            </tbody>
        </table>`;
 
    return html;
}

// Add Purchase
function addPurchase() {
 
    let typeRaw = document.getElementById("ticketType").value;
    let qtyRaw  = document.getElementById("quantity").value;
    let promo   = document.getElementById("promoCode").value;
 
    // Validate — returns null if invalid (error already shown)
    let validated = validateInputs(typeRaw, qtyRaw);
    if (validated === null) return;
 
    let { type, qty } = validated;
 
    // Calculate
    let calc = calculatePurchase(type, qty, promo);
 
    // Update running totals
    purchaseCount++;
    totalTicketsSold += qty;
    if (type === "REG") regTicketsSold += qty;
    if (type === "STU") stuTicketsSold += qty;
    if (type === "VIP") vipTicketsSold += qty;
    grandTotal += calc.total;
 
    // Display receipt
    let receiptArea = document.getElementById("receiptArea");
    receiptArea.innerHTML = buildReceiptHTML(type, qty, calc, purchaseCount);
 
    // Reset form
    document.getElementById("ticketType").value  = "";
    document.getElementById("quantity").value    = "";
    document.getElementById("promoCode").value   = "";
    clearError();
}

// Ticket Purchase Summary
function showSummary() {
 
    let summaryArea = document.getElementById("summaryArea");
 
    if (purchaseCount === 0) {
        summaryArea.innerHTML = `<p class="placeholder-text">No purchases yet — add one first!</p>`;
        return;
    }
 
    summaryArea.innerHTML = `
        <table class="receipt-table summary-table">
            <thead>
                <tr><th colspan="2">Session Summary</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Total Purchases</td>
                    <td>${purchaseCount}</td>
                </tr>
                <tr>
                    <td>Total Tickets Sold</td>
                    <td>${totalTicketsSold}</td>
                </tr>
                <tr>
                    <td>&nbsp;&nbsp;REG Tickets</td>
                    <td>${regTicketsSold}</td>
                </tr>
                <tr>
                    <td>&nbsp;&nbsp;STU Tickets</td>
                    <td>${stuTicketsSold}</td>
                </tr>
                <tr>
                    <td>&nbsp;&nbsp;VIP Tickets</td>
                    <td>${vipTicketsSold}</td>
                </tr>
                <tr class="total-row">
                    <td>Grand Total (incl. tax)</td>
                    <td>$${grandTotal.toFixed(2)}</td>
                </tr>
            </tbody>
        </table>`;
}