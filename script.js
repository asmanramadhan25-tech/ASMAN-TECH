document.addEventListener("DOMContentLoaded", function() {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            // Get customer details
            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const service = document.getElementById("service").value;

            const message = document.getElementById("message").value.trim();

            // Your ASMAN TECH WhatsApp number
            // Replace this with your actual number
            const phoneNumber = "254117045783";

            // Prepare the enquiry
            const enquiry =
                "Hello ASMAN TECH!\n\n" +
                "My name is: " + name + "\n" +
                "Email: " + email + "\n" +
                "Service needed: " + service + "\n\n" +
                "Message: " + message;

            // Convert message into URL format
            const encodedMessage = encodeURIComponent(enquiry);

            // Create WhatsApp link
            const whatsappLink =
                "https://wa.me/" + phoneNumber +
                "?text=" + encodedMessage;

            // Open WhatsApp
            window.open(whatsappLink, "_blank");

        });

    }

});