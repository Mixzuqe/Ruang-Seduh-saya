// 1. Initialize Icons
lucide.createIcons();

// 2. Menu Data & Rendering Logic
const menuData = [
    { id: 1, name: "Ruang Seduh Signature", desc: "Espresso, susu segar, gula aren organik, dan krim lembut.", price: "Rp 28.000", category: "signature", badge: "Best Seller", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "Latte Pandan Wangi", desc: "Perpaduan latte klasik dengan ekstrak pandan asli.", price: "Rp 30.000", category: "signature", badge: "", img: "Latte_Pandan_Wangi.jpeg" },
    { id: 3, name: "Caffe Latte", desc: "Espresso klasik dengan steamed milk yang seimbang.", price: "Rp 25.000", category: "kopi", badge: "", img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=800&auto=format&fit=crop" },
    { id: 4, name: "Manual Brew V60", desc: "Pilihan biji kopi lokal single origin (Tanya barista).", price: "Rp 32.000", category: "kopi", badge: "Pilihan Eksekutif", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop" },
    { id: 5, name: "Matcha Latte", desc: "Uji matcha premium dipadukan dengan susu murni.", price: "Rp 30.000", category: "non-kopi", badge: "", img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=800&auto=format&fit=crop" },
    { id: 6, name: "Artisan Tea", desc: "Pilihan teh: Chamomile, Earl Grey, atau Jasmine.", price: "Rp 22.000", category: "non-kopi", badge: "", img: "Artisan_Tea.jpeg" },
    { id: 7, name: "Croissant Butter", desc: "Classic french pastry, renyah di luar, lembut di dalam.", price: "Rp 25.000", category: "makanan", badge: "Baru", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop" },
    { id: 8, name: "Brownies Sea Salt", desc: "Fudgy brownies dengan taburan sea salt lokal.", price: "Rp 20.000", category: "makanan", badge: "", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop" },
    { id: 9, name: "Platter Gurih", desc: "Kentang goreng, sosis, dan chicken wings untuk berbagi.", price: "Rp 45.000", category: "makanan", badge: "", img: "Platter_Gurih.jpeg" },
];

const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderMenu(category = 'all') {
    menuGrid.innerHTML = '';
    
    const filteredData = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);

    filteredData.forEach((item, index) => {
        // Add staggered animation delay
        const delay = index * 50; 
        
        const card = document.createElement('div');
        card.className = `menu-card bg-white p-5 rounded-2xl shadow-sm border border-brand-dark/5 flex flex-col justify-between animate-fade-in`;
        card.style.animationDelay = `${delay}ms`;
        
        // Menempatkan badge di atas gambar
        let badgeHTML = item.badge 
            ? `<span class="absolute top-3 left-3 bg-brand-cream/95 backdrop-blur-md text-brand-mocha text-xs font-bold px-3 py-1 rounded-full shadow-sm z-10">${item.badge}</span>` 
            : '';

        card.innerHTML = `
            <div>
                <div class="relative mb-5 rounded-xl overflow-hidden group">
                    <img src="${item.img}" alt="${item.name}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500">
                    ${badgeHTML}
                </div>
                <h3 class="font-serif font-bold text-xl text-brand-dark mb-2">${item.name}</h3>
                <p class="text-brand-dark/60 text-sm mb-6 leading-relaxed">${item.desc}</p>
            </div>
            <div class="flex justify-between items-center pt-4 border-t border-brand-dark/5">
                <span class="font-bold text-brand-mocha">${item.price}</span>
                <button class="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-colors" title="Pesan sekarang">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                </button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
    // Re-initialize icons inside new elements
    lucide.createIcons();
}

// Initialize Menu
renderMenu();

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active classes
        filterBtns.forEach(b => {
            b.classList.remove('bg-brand-dark', 'text-white');
            b.classList.add('bg-white', 'text-brand-dark');
        });
        
        // Add active class to clicked
        btn.classList.remove('bg-white', 'text-brand-dark');
        btn.classList.add('bg-brand-dark', 'text-white');

        // Render specific category
        renderMenu(btn.dataset.filter);
    });
});

// 3. Navbar Scroll Effect & Mobile Menu
const navbar = document.getElementById('navbar');
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-sm', 'bg-brand-cream/95');
        navbar.classList.remove('bg-brand-cream/90', 'border-b', 'border-brand-dark/5');
    } else {
        navbar.classList.remove('shadow-sm', 'bg-brand-cream/95');
        navbar.classList.add('bg-brand-cream/90', 'border-b', 'border-brand-dark/5');
    }
});

// Toggle Mobile Menu
mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when link clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 4. Reservation Form Handling (No alerts, using DOM manipulation)
const resForm = document.getElementById('reservation-form');
const successMsg = document.getElementById('success-message');
const resetBtn = document.getElementById('reset-btn');

if (resForm) {
    resForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        // Here you would normally send data to server via fetch/axios
        // For now, we simulate success:
        
        // Add a simple loading state to button
        const submitBtn = resForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Memproses...';
        submitBtn.disabled = true;

        setTimeout(() => {
            resForm.classList.add('hidden');
            if (successMsg) successMsg.classList.remove('hidden');
            // Reset button state for future
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 800); // simulate network request
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (resForm) {
            resForm.reset();
            resForm.classList.remove('hidden');
        }
        if (successMsg) successMsg.classList.add('hidden');
    });
}

// 5. Scroll Reveal Animation Logic
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Optional: Only animate once
        }
    });
}, {
    threshold: 0.15, // Trigger when 15% visible
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// Set minimum date for reservation to today
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}
