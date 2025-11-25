// Initialize EmailJS with your public key
(function () {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Handle form submission
document.querySelector('.contact-form-container form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const message = this.querySelector('textarea').value;

    // Generate 20-word summary
    const words = message.trim().split(/\s+/);
    const summary = words.slice(0, 20).join(' ') + (words.length > 20 ? '...' : '');

    // Prepare email parameters
    const templateParams = {
        from_name: name,
        from_email: email,
        phone: phone,
        message: message,
        summary: summary,
        to_email: 'info@salketbi.com'
    };

    // Change button text to show loading
    const submitBtn = this.querySelector('.contact-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Send email using EmailJS
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function (response) {
            alert('Message sent successfully! We will contact you soon.');
            document.querySelector('.contact-form-container form').reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, function (error) {
            alert('Failed to send message. Please try again or contact us directly.');
            console.error('EmailJS Error:', error);
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
});