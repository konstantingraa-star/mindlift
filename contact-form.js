// Contact Form Submission Handler

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Bitte füllen Sie alle erforderlichen Felder aus.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Bitte geben Sie eine gültige E-Mail-Adresse ein.');
            return;
        }

        // Success message (in production, you'd send this to a backend)
        console.log('Formular gesendet:', { name, email, phone, subject, message });
        alert(`Danke ${name}! Wir haben deine Nachricht erhalten und werden uns bald bei dir melden.`);

        // Reset form
        contactForm.reset();
    });
}
