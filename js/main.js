document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const footer = document.getElementById('main-footer');
    const loadHeader = fetch('header.html').then(res => res.text());
    const loadFooter = fetch('footer.html').then(res => res.text());

    Promise.all([loadHeader, loadFooter]).then(([headerHtml, footerHtml]) => {
        if (header) header.innerHTML = headerHtml;
        if (footer) footer.innerHTML = footerHtml;
        initializeMobileMenu();
        initializeDropdown();
        initializeModal();
        initializeSmoothScroll();
        initializeSlider();
        initializeAccordion();
        setActiveNavLink();
    });

    
    if (document.getElementById('contact-form')) {
        initializeContactForm();
    }
});

function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

function initializeDropdown() {
    const dropdowns = document.querySelectorAll('.nav-item-dropdown');
    if (!dropdowns) return;

    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', () => {
            const menu = dropdown.querySelector('.dropdown-menu');
            if (menu) menu.style.display = 'block';
        });
        dropdown.addEventListener('mouseleave', () => {
            const menu = dropdown.querySelector('.dropdown-menu');
            if (menu) menu.style.display = 'none';
        });
    });
}

function initializeModal() {
    const modal = document.getElementById('modal');
    const openBtn = document.querySelector('.modal-open-btn');
    const closeBtn = document.querySelector('.close-btn');
    if (!modal || !openBtn || !closeBtn) return;

    openBtn.addEventListener('click', () => modal.style.display = 'block');
    closeBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
        }
    });
}

function initializeSmoothScroll() {
    document.querySelectorAll('.smooth-scroll').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function initializeSlider() {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    const slideCount = slides.length;
    const slideWidth = slides[0].clientWidth;

    function goToSlide(index) {
        slider.style.transform = `translateX(-${index * slideWidth}px)`;
        currentIndex = index;
    }

    nextBtn.addEventListener('click', () => {
        const newIndex = (currentIndex + 1) % slideCount;
        goToSlide(newIndex);
    });

    prevBtn.addEventListener('click', () => {
        const newIndex = (currentIndex - 1 + slideCount) % slideCount;
        goToSlide(newIndex);
    });

    // Auto-slide
    setInterval(() => {
        nextBtn.click();
    }, 5000);
}

function initializeAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    if (!accordionItems) return;

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = header.querySelector('i');

        header.addEventListener('click', () => {
            const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

            
            document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = '0px');
            document.querySelectorAll('.accordion-header i').forEach(i => i.className = 'fas fa-plus');

            
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + 'px';
                icon.className = 'fas fa-minus';
            }
        });
    });
}


function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initializeContactForm() {
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            fullName: this.elements.fullName.value,
            email: this.elements.email.value,
            message: this.elements.message.value,
        };

        
        if (!formData.fullName || !formData.email || !formData.message) {
            formMessage.textContent = 'Please fill out all fields.';
            formMessage.style.color = 'red';
            return;
        }

        fetch('http://localhost:3001/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
        .then(response => response.json())
        .then(data => {
            formMessage.textContent = 'Thank you, your message has been sent!';
            formMessage.style.color = 'green';
            form.reset();
        })
        .catch((error) => {
            formMessage.textContent = 'Sorry, there was an error sending your message. Please try again later.';
            formMessage.style.color = 'red';
        });
    });
}
