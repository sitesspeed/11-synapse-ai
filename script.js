// script.js - SynapseAI Interactivity

document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-btn');
        
        btn.addEventListener('click', () => {
            // Fechar os outros
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Alternar o atual
            item.classList.toggle('active');
        });
    });

    // Team Section Accordion (Basic toggle for UI effect)
    const accItems = document.querySelectorAll('.acc-item');
    
    accItems.forEach(item => {
        const btn = item.querySelector('.acc-btn');
        btn.addEventListener('click', () => {
            const span = btn.querySelector('span');
            if(span.innerText === '+') {
                span.innerText = '-';
                item.style.borderColor = 'var(--neon-red)';
            } else {
                span.innerText = '+';
                item.style.borderColor = 'var(--border-color)';
            }
        });
    });
});
