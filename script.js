// Global Variables
let currentPage = window.location.pathname.split('/').pop() || 'index.html';

// DOM Elements
const loader = document.querySelector('.loader');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const orderForm = document.getElementById('orderForm');
const contactForm = document.getElementById('contactForm');
const menuGrid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initLoader();
    initNavbar();
    initMobileMenu();
    initNavActive();
    initOrderForm();
    initContactForm();
    initMenuFilter();
    initQuantityControls();
    initSmoothScroll();
});

// 1. LOADING SCREEN
function initLoader() {
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2000);
}

// 2. NAVBAR SCROLL EFFECT
function initNavbar() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 3. MOBILE HAMBURGER MENU
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// 4. ACTIVE NAV LINK
function initNavActive() {
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// 5. MENU FILTERING
function initMenuFilter() {
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            
            // Filter menu items
            const menuItems = document.querySelectorAll('.menu-card');
            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// 6. ORDER FORM FUNCTIONALITY
function initOrderForm() {
    if (!orderForm) return;

    const foodItem = document.getElementById('foodItem');
    const quantity = document.getElementById('quantity');
    const deliveryType = document.getElementById('deliveryType');
    const itemTotal = document.getElementById('itemTotal');
    const deliveryFee = document.getElementById('deliveryFee');
    const grandTotal = document.getElementById('grandTotal');
    const confirmationModal = document.getElementById('confirmationModal');

    // Calculate prices
    function calculateTotal() {
        const selectedFood = foodItem.value;
        const qty = parseInt(quantity.value) || 1;
        const delivery = deliveryType.value === 'delivery' ? 50 : 0;

        // Extract price from food item
        const priceMatch = selectedFood.match(/₹(\d+)/);
        const pricePerItem = priceMatch ? parseInt(priceMatch[1]) : 100;

        const itemTotalPrice = pricePerItem * qty;
        const grandTotalPrice = itemTotalPrice + delivery;

        itemTotal.textContent = `₹${itemTotalPrice}`;
        deliveryFee.textContent = `₹${delivery}`;
        grandTotal.innerHTML = `<strong>₹${grandTotalPrice}</strong>`;
    }

    // Event listeners for calculations
    foodItem.addEventListener('change', calculateTotal);
    quantity.addEventListener('input', calculateTotal);
    deliveryType.addEventListener('change', calculateTotal);

    // Order form submission
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('customerName').value,
            phone: document.getElementById('phoneNumber').value,
            food: foodItem.value,
            quantity: quantity.value,
            delivery: deliveryType.value,
            total: grandTotal.textContent
        };

        // Show confirmation modal
        showOrderConfirmation(formData);
        orderForm.reset();
        calculateTotal(); // Reset to default
    });
}

// 7. QUANTITY CONTROLS
function initQuantityControls() {
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const quantity = document.getElementById('quantity');

    if (qtyMinus && qtyPlus && quantity) {
        qtyMinus.addEventListener('click', () => {
            if (quantity.value > 1) {
                quantity.value = parseInt(quantity.value) - 1;
            }
        });

        qtyPlus.addEventListener('click', () => {
            if (quantity.value < 10) {
                quantity.value = parseInt(quantity.value) + 1;
            }
        });
    }
}

// 8. CONTACT FORM
function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            message: document.getElementById('contactMessage').value
        };

        // Show success message
        alert('Thank you for your message! We will get back to you within 24 hours. 🍽️');
        contactForm.reset();
    });
}

// 9. ORDER CONFIRMATION MODAL
function showOrderConfirmation(data) {
    const confirmationModal = document.getElementById('confirmationModal');
    const confirmationMessage = document.getElementById('confirmationMessage');
    const orderDetails = document.querySelector('.order-details');

    if (confirmationModal) {
        confirmationMessage.textContent = `Your order for ${data.quantity} x ${data.food} has been placed successfully!`;
        
        orderDetails.innerHTML = `
            <div style="margin-bottom: 1rem;">
                <strong>Name:</strong> ${data.name}<br>
                <strong>Phone:</strong> ${data.phone}<br>
                <strong>Delivery:</strong> ${data.delivery === 'delivery' ? 'Delivery (₹30)' : 'Pickup (Free)'}
            </div>
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.2);">
                <strong>Total: ${data.total}</strong><br>
                <small>Order #${Math.floor(Math.random() * 10000)} | Est. delivery: 15-20 mins</small>
            </div>
        `;

        confirmationModal.classList.add('active');
    }
}

// Close modal function (global for HTML onclick)
function closeModal() {
    const confirmationModal = document.getElementById('confirmationModal');
    if (confirmationModal) {
        confirmationModal.classList.remove('active');
    }
}

// Close modal on outside click
document.addEventListener('click', (e) => {
    const confirmationModal = document.getElementById('confirmationModal');
    if (confirmationModal && e.target === confirmationModal) {
        closeModal();
    }
});

// 10. SMOOTH SCROLLING
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 11. ADD CSS ANIMATION FOR MENU ITEMS (if needed)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// 12. PARALLAX EFFECT FOR HERO (Optional Enhancement)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-bg');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// 13. MOBILE MENU ANIMATION (CSS + JS)
const mobileMenuStyle = document.createElement('style');
mobileMenuStyle.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 80px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 80px);
            background: rgba(15, 23, 42, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
            z-index: 999;
        }
        .nav-menu.active {
            left: 0;
        }
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;
document.head.appendChild(mobileMenuStyle);

// 14. AUTO-HIDE FLOATING BUTTON ON SCROLL (Optional)
let floatingBtnVisible = true;
window.addEventListener('scroll', () => {
    const floatingBtn = document.querySelector('.floating-order-btn');
    if (floatingBtn) {
        if (window.scrollY > 300 && floatingBtnVisible) {
            floatingBtn.style.transform = 'translateY(100px)';
            floatingBtnVisible = false;
        } else if (window.scrollY <= 300 && !floatingBtnVisible) {
            floatingBtn.style.transform = 'translateY(0)';
            floatingBtnVisible = true;
        }
    }
});

// 15. ESC KEY TO CLOSE MODAL
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

console.log('🌟 NeoBite - All scripts loaded successfully! 🚀');