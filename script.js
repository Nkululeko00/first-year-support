// Simple form handling & validation
document.getElementById("serviceForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your request has been received. We will contact you on WhatsApp.");
    this.reset();
});