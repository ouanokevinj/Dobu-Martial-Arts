let currentSlideIndex = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const dots = document.querySelectorAll('.dot');

        function showSlide(index) {
            if (index >= slides.length) {
                currentSlideIndex = 0;
            } else if (index < 0) {
                currentSlideIndex = slides.length - 1;
            } else {
                currentSlideIndex = index;
            }

            slides.forEach((slide, i) => {
                slide.style.display = i === currentSlideIndex ? 'block' : 'none';
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlideIndex);
            });
        }

        function currentSlide(index) {
            showSlide(index);
        }

        // Initialize first slide
        showSlide(currentSlideIndex);

        // Auto slide change every 3 seconds
        setInterval(() => {
            showSlide(currentSlideIndex + 1);
        }, 3000);