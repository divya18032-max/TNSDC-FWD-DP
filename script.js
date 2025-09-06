// Handle contact form submission

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("✅ Message Sent Successfully!");

  this.reset(); // Clear form fields

});