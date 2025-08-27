// Sindhiyat - Community Po    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Support form handling
    const supportForm = document.getElementById('supportForm');
    if (supportForm) {
        supportForm.addEventListener('submit', handleSupportForm);
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@@]+$/;
        return emailRegex.test(email);
    }

    // Handle support form submission
    function handleSupportForm(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const type = document.getElementById('type').value;
        const message = document.getElementById('message').value.trim();
        const amount = document.getElementById('amount').value;

        // Validation
        if (!name || !email || !type) {
            alert('Please fill in all required fields.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (type === 'donation' && (!amount || amount <= 0)) {
            alert('Please enter a valid donation amount.');
            return;
        }

        // For now, just show a success message
        // In a real application, this would send data to a server
        alert(`Thank you ${name}! Your ${type} request has been submitted successfully. We will get back to you soon.`);

        // Reset form
        event.target.reset();
        document.getElementById('amountGroup').style.display = 'none';
    }

    // Placeholder for future features
    console.log('Sindhiyat portal loaded successfully!');
});
