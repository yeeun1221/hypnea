document.addEventListener('DOMContentLoaded', () => {
    // Generate Stars
    const starContainer = document.querySelector('.star-container');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 3 + 1;
        
        // Random animation duration
        const duration = Math.random() * 3 + 2;
        
        star.style.left = `${x}vw`;
        star.style.top = `${y}vh`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animation = `twinkle ${duration}s infinite alternate, floatStar ${duration * 3}s infinite alternate ease-in-out`;
        star.style.animationDelay = `${Math.random() * 5}s, ${Math.random() * 5}s`;
        
        // Make some stars gold colored
        if (Math.random() > 0.8) {
            star.style.backgroundColor = '#d4bc8b';
            star.style.boxShadow = '0 0 5px #d4bc8b';
        }
        
        starContainer.appendChild(star);
    }

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Don't unobserve to allow animations to replay? Usually we unobserve.
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    // Image Zoom Logic
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <img class="modal-content" id="modal-img">
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById('modal-img');
    const closeModal = document.querySelector('.close-modal');
    
    const zoomableImages = document.querySelectorAll('.product-gallery img, .gallery-img');
    zoomableImages.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modal.classList.add('active');
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Stardust Interaction
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.3) return; // Controls the density of the particles

        const particle = document.createElement('div');
        particle.className = 'stardust';
        
        const offsetX = (Math.random() - 0.5) * 30;
        const offsetY = (Math.random() - 0.5) * 30;
        
        particle.style.left = `${e.clientX + offsetX}px`;
        particle.style.top = `${e.clientY + offsetY}px`;
        
        const size = Math.random() * 8 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    });
});
