function openEnvelope() {
    const wrapper = document.querySelector('.envelope-wrapper');
    if (!wrapper.classList.contains('opened')) {
        wrapper.classList.add('opened');
        
        // Wait for the animation to finish before showing the button
        setTimeout(() => {
            const btn = document.getElementById('giftButton');
            if(btn) btn.classList.remove('hidden');
        }, 1000);
    }
}

// Transfers the user to the portrait page
function goToGift(event) {
    if (event) event.stopPropagation(); // Prevents double-triggering
    window.location.href = "image.html"; 
}

// Optional: Background Floating Hearts (for index.html)
setInterval(() => {
    // Only run if we are on the index page
    if (document.getElementById('hearts-container')) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-5vh';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.color = '#ff80ab';
        heart.style.opacity = Math.random();
        heart.style.transition = 'transform 4s linear, opacity 4s';
        document.body.appendChild(heart);
        setTimeout(() => {
            heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 100);
        setTimeout(() => heart.remove(), 4000);
    }
}, 500);