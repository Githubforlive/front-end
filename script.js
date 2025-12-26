let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');

function showSlide(n) {
    if (n >= slides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = n;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');
    
    // Update indicators
    indicators.forEach(indicator => indicator.classList.remove('active'));
    indicators[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

showSlide(currentSlide);

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
});

function setupMobileDropdowns() {
    const dropdownParents = document.querySelectorAll('.has-dropdown > a');
    dropdownParents.forEach(parent => {
        parent.removeEventListener('click', handleDropdownClick);
        if (window.innerWidth <= 768) {
            parent.addEventListener('click', handleDropdownClick);
        }
    });
}

function handleDropdownClick(e) {
    e.preventDefault();
    e.stopPropagation();
    const dropdown = this.nextElementSibling;
    
    // Close other dropdowns at the same level
    const siblings = this.parentElement.parentElement.querySelectorAll(':scope > .has-dropdown > .dropdown');
    siblings.forEach(sibling => {
        if (sibling !== dropdown) {
            sibling.classList.remove('active');
        }
    });
    
    dropdown.classList.toggle('active');
}

setupMobileDropdowns();

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) {
        navMenu.classList.remove('active');
        // Close all dropdowns when menu closes
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
    setupMobileDropdowns();
});

