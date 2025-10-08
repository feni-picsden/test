/* ===========================
   Main JavaScript File
   Shared utilities across all pages
   =========================== */

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Utility function to show results
function showResult(elementId, message, isError = false) {
    const resultElement = document.getElementById(elementId);
    if (resultElement) {
        resultElement.innerHTML = message;
        resultElement.classList.add('show');
        
        if (isError) {
            resultElement.classList.add('error');
        } else {
            resultElement.classList.remove('error');
        }
    }
}

// Utility function to validate number input
function validateNumber(value, fieldName) {
    if (value === '' || isNaN(value)) {
        return `⚠️ Please enter a valid ${fieldName}`;
    }
    return null;
}

