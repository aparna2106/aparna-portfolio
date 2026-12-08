document.addEventListener("DOMContentLoaded", function () {

    emailjs.init({
        publicKey: "TNhg8HUNZTkd9Vb2Q"
    });

    const form = document.getElementById("contactForm");
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        button.disabled = true;
        button.textContent = "Sending...";

        const templateParams = {
            name: document.getElementById("senderName").value,
            email: document.getElementById("senderEmail").value,
            title: document.getElementById("senderSubject").value,
            message: form.querySelector("textarea").value,
            time: new Date().toLocaleString()
        };

        emailjs.send(
            "service_do6adjv",
            "template_numbfkg",
            templateParams
        )
            .then(function () {
                alert("Message sent successfully!");
                form.reset();
            })
            .catch(function (error) {
                alert("Failed to send message. Please try again.");
                console.error(error);
            })
            .finally(function () {
                button.disabled = false;
                button.textContent = "Send Message";
            });

    });

});