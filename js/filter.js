document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const templateCards = document.querySelectorAll('.templates-grid .template-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            templateCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Small timeout for smooth display transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.querySelector('.lang-btn') || document.getElementById('langToggle');
    
    if (!langBtn) return;

    // Track current language state ('en' or 'am')
    let currentLang = 'en';

    langBtn.addEventListener('click', () => {
        // Toggle language
        currentLang = currentLang === 'en' ? 'am' : 'en';

        // Select all elements marked for English or Amharic
        const englishElements = document.querySelectorAll('.lang-en');
        const amharicElements = document.querySelectorAll('.lang-am');

        if (currentLang === 'am') {
            // Show Amharic, Hide English
            englishElements.forEach(el => el.style.display = 'none');
            amharicElements.forEach(el => el.style.display = '');
            langBtn.textContent = 'English / EN'; // Update button label if desired
        } else {
            // Show English, Hide Amharic
            englishElements.forEach(el => el.style.display = '');
            amharicElements.forEach(el => el.style.display = 'none');
            langBtn.textContent = 'አማርኛ / AM'; // Update button label if desired
        }
    });
});