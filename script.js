// JavaScript Assignment #6 – Switch Statement
// Author: Your Name
// Date: 2026-01-17

// ==============================
// 1. Employee Role Access System
// ==============================
let role = prompt("Enter your role (admin / manager / developer / intern)").toLowerCase();

switch(role) {
    case "admin":
        alert("Full system access");
        break;
    case "manager":
        alert("Team management access");
        break;
    case "developer":
        alert("Code access");
        break;
    case "intern":
        alert("Limited access");
        break;
    default:
        alert("Invalid input. Please try again.");
}

// ==============================
// 2. Online Payment Method Selection
// ==============================
let payment = prompt("Choose payment method (credit / debit / upi / cod)").toLowerCase();

switch(payment) {
    case "credit":
        alert("You selected Credit Card. Payment will be processed shortly.");
        break;
    case "debit":
        alert("You selected Debit Card. Payment will be processed shortly.");
        break;
    case "upi":
        alert("You selected UPI. Please complete the payment on your UPI app.");
        break;
    case "cod":
        alert("You selected Cash on Delivery. Please pay when your order arrives.");
        break;
    default:
        alert("Invalid input. Please try again.");
}

// ==============================
// 3. Order Status Checker
// ==============================
let orderStatus = prompt("Enter order status (placed / packed / shipped / delivered / cancelled)").toLowerCase();

switch(orderStatus) {
    case "placed":
        alert("Your order has been placed successfully.");
        break;
    case "packed":
        alert("Your order is packed and ready to ship.");
        break;
    case "shipped":
        alert("Your order has been shipped.");
        break;
    case "delivered":
        alert("Your order has been delivered. Enjoy!");
        break;
    case "cancelled":
        alert("Your order has been cancelled.");
        break;
    default:
        alert("Invalid input. Please try again.");
}

// ==============================
// 4. Office Working Day Checker
// ==============================
let day = prompt("Enter day name (Monday – Sunday)").toLowerCase();

switch(day) {
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
        alert("Working day");
        break;
    case "saturday":
        alert("Half day");
        break;
    case "sunday":
        alert("Holiday");
        break;
    default:
        alert("Invalid input. Please try again.");
}

