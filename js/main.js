// Marigold Home Daycare - Main JavaScript

// ============================================
// ENHANCED PARALLAX SCROLL MANAGER
// ============================================

class ParallaxManager {
    constructor() {
        this.parallaxSections = [];
        this.ticking = false;
        this.init();
    }

    init() {
        // Find all parallax sections
        this.parallaxSections = document.querySelectorAll('.parallax-section');
        
        if (this.parallaxSections.length > 0) {
            window.addEventListener('scroll', () => this.onScroll(), { passive: true });
            this.onScroll(); // Initial call
            console.log('Parallax Manager initialized with', this.parallaxSections.length, 'sections');
        }
    }

    onScroll() {
        if (!this.ticking) {
            window.requestAnimationFrame(() => this.updateParallax());
            this.ticking = true;
        }
    }

    updateParallax() {
        this.parallaxSections.forEach(section => {
            const parallaxBg = section.querySelector('.parallax-bg');
            if (!parallaxBg) return;
            
            const rect = section.getBoundingClientRect();
            const scrollY = window.pageYOffset;
            
            // Calculate parallax offset - smoother effect
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yOffset = (rect.top + scrollY - window.scrollY) * 0.5;
                parallaxBg.style.transform = `translateY(${yOffset}px)`;
            }
        });
        
        this.ticking = false;
    }

    // Reinitialize after page load
    reinitialize() {
        this.parallaxSections = document.querySelectorAll('.parallax-section');
        if (this.parallaxSections.length > 0) {
            this.onScroll();
        }
    }
}

// ============================================
// SMOOTH PAGE TRANSITIONS
// ============================================

class PageTransitionManager {
    constructor() {
        this.isTransitioning = false;
        this.transitionDuration = 400;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.updateActiveNavLink();
        console.log('Page Transition Manager initialized');
    }

    setupNavigation() {
        // Add transition class on all internal links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (!link) return;
            
            const href = link.getAttribute('href');
            
            // Only intercept internal page links
            if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto')) {
                // Add fade out effect
                const html = document.documentElement;
                html.style.opacity = '0.7';
                html.style.transition = 'opacity 0.3s ease';
                
                // Let browser handle normal navigation after brief delay
                setTimeout(() => {
                    window.location.href = href;
                }, 150);
            }
        });
    }

    updateActiveNavLink() {
        const currentPath = window.location.pathname;
        const filename = currentPath.split('/').pop() || 'index.html';
        
        // Update all nav links
        document.querySelectorAll('nav a[href]').forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');
            if (href && (href === filename || href.includes(filename))) {
                link.classList.add('active');
            }
        });
    }
}


// ============================================
// ACCORDION TOGGLE FUNCTIONALITY
// ============================================

function toggleAccordion(element) {
    if (!element) return;
    
    const isActive = element.classList.contains('active');
    
    // Close all other accordions
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current
    if (!isActive) {
        element.classList.add('active');
    }
}

function setupAccordions() {
    document.querySelectorAll('.accordion-item').forEach(item => {
        // Remove old listeners by cloning
        const newItem = item.cloneNode(true);
        item.parentNode.replaceChild(newItem, item);
        
        // Add click listener
        newItem.addEventListener('click', function(e) {
            // Don't trigger if clicking on a link within the accordion
            if (e.target.closest('a')) return;
            toggleAccordion(this);
        });
    });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// ============================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Remove existing listener to avoid duplicates
        const clonedAnchor = anchor.cloneNode(true);
        anchor.parentNode.replaceChild(clonedAnchor, anchor);
        
        clonedAnchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================

let scrollListener = null;

function setupHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // Remove old listener if exists
    if (scrollListener) {
        window.removeEventListener('scroll', scrollListener);
    }
    
    scrollListener = () => {
        if (window.scrollY > 100) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
    };
    
    window.addEventListener('scroll', scrollListener);
}

// ============================================
// MOBILE MENU AUTO-CLOSE
// ============================================

function setupMobileMenuClose() {
    document.querySelectorAll('nav a').forEach(link => {
        const clickHandler = () => {
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                toggleMobileMenu();
            }
        };
        
        // Remove old listener
        link.removeEventListener('click', clickHandler);
        link.addEventListener('click', clickHandler);
    });
}

// ============================================
// UTILITY FUNCTION FOR API CALLS
// ============================================

async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}

// ============================================
// CONTACT FORM MODAL MANAGER
// ============================================

class ContactFormModal {
    constructor() {
        this.whatsappNumber = '+14379861525';
        this.selectedDate = null;
        this.selectedTime = null;
        this.currentMonth = new Date();
        this.currentMonth.setDate(1);
        this.init();
    }

    init() {
        if (!document.getElementById('contact-form-modal')) {
            this.createModal();
        }
        this.setupEventListeners();
    }

    createModal() {
        const dayHeaders = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
            .map(d => `<div class="text-center text-xs font-bold text-on-surface-variant py-2">${d}</div>`)
            .join('');

        const modalHTML = `
            <div id="contact-form-modal" class="fixed inset-0 bg-black/50 z-50 items-center justify-center p-4" style="display:none">
                <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                    <div class="p-6 md:p-8">

                        <!-- Step 1: Calendar -->
                        <div id="step-calendar">
                            <div class="flex justify-between items-center mb-6">
                                <h2 class="font-headline-lg text-headline-lg text-primary">Schedule a Tour</h2>
                                <button id="close-contact-form" class="text-gray-400 hover:text-gray-600 transition-colors">
                                    <span class="material-symbols-outlined text-[28px]">close</span>
                                </button>
                            </div>

                            <div class="flex items-center justify-between mb-2">
                                <button id="prev-month" class="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors">
                                    <span class="material-symbols-outlined">chevron_left</span>
                                </button>
                                <span id="month-year-label" class="font-bold text-on-surface text-base"></span>
                                <button id="next-month" class="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors">
                                    <span class="material-symbols-outlined">chevron_right</span>
                                </button>
                            </div>

                            <div class="grid grid-cols-7">${dayHeaders}</div>
                            <div id="calendar-grid" class="grid grid-cols-7 gap-y-1"></div>

                            <div id="time-slots-container" class="hidden mt-5 pt-5 border-t border-outline-variant">
                                <p id="time-slots-label" class="text-sm font-bold text-on-surface mb-3"></p>
                                <div id="time-slots-grid" class="grid grid-cols-3 gap-2"></div>
                            </div>
                        </div>

                        <!-- Step 2: Form -->
                        <div id="step-form" class="hidden">
                            <div class="flex justify-between items-start mb-6">
                                <div class="flex items-center gap-3">
                                    <button id="back-to-calendar" class="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors flex-shrink-0">
                                        <span class="material-symbols-outlined">arrow_back</span>
                                    </button>
                                    <div>
                                        <h2 class="font-headline-lg text-headline-lg text-primary">Your Details</h2>
                                        <p id="selected-time-display" class="text-sm text-primary font-medium mt-0.5"></p>
                                    </div>
                                </div>
                                <button id="close-contact-form-2" class="text-gray-400 hover:text-gray-600 transition-colors mt-1 flex-shrink-0">
                                    <span class="material-symbols-outlined text-[28px]">close</span>
                                </button>
                            </div>

                            <form id="contact-form" class="space-y-4">
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Inquiry Type</label>
                                    <div class="flex gap-2 p-1 rounded-2xl" style="background:#f1f0ee">
                                        <button type="button" id="inquiry-weekday-btn" class="flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all bg-white text-primary shadow">Weekday</button>
                                        <button type="button" id="inquiry-weekend-btn" class="flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all text-gray-400">Weekend</button>
                                    </div>
                                    <input type="hidden" id="inquiry-type" value="Weekday Inquiry">
                                </div>
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Your Name *</label>
                                    <input type="text" id="form-name" required class="w-full px-4 py-3 border border-outline rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="John Doe">
                                </div>
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Email *</label>
                                    <input type="email" id="form-email" required class="w-full px-4 py-3 border border-outline rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="john@example.com">
                                </div>
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Phone Number *</label>
                                    <input type="tel" id="form-phone" required class="w-full px-4 py-3 border border-outline rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="+1 (123) 456-7890">
                                </div>
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Child's Age (Optional)</label>
                                    <input type="text" id="form-age" class="w-full px-4 py-3 border border-outline rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="e.g., 2-3 years">
                                </div>
                                <div>
                                    <label class="block text-sm font-label-md text-on-background mb-2">Questions or Comments (Optional)</label>
                                    <textarea id="form-message" rows="3" class="w-full px-4 py-3 border border-outline rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none" placeholder="Tell us what you'd like to know..."></textarea>
                                </div>
                                <button type="submit" class="w-full bg-primary text-on-primary py-3 rounded-2xl font-headline-md hover:scale-105 active:scale-95 transition-all shadow-lg mt-2">
                                    Send via WhatsApp
                                </button>
                            </form>

                            <p class="text-xs text-on-background/60 mt-4 text-center">We'll contact you via WhatsApp to confirm your tour.</p>
                        </div>

                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    setupEventListeners() {
        document.getElementById('close-contact-form')?.addEventListener('click', () => this.closeModal());
        document.getElementById('close-contact-form-2')?.addEventListener('click', () => this.closeModal());
        document.getElementById('back-to-calendar')?.addEventListener('click', () => this.showStep('calendar'));
        document.getElementById('prev-month')?.addEventListener('click', () => this.changeMonth(-1));
        document.getElementById('next-month')?.addEventListener('click', () => this.changeMonth(1));

        const overlay = document.getElementById('contact-form-modal');
        overlay?.addEventListener('click', (e) => {
            if (e.target === overlay) this.closeModal();
        });

        document.getElementById('contact-form')?.addEventListener('submit', (e) => this.handleFormSubmit(e));

        document.getElementById('inquiry-weekday-btn')?.addEventListener('click', () => this.setInquiryType('weekday'));
        document.getElementById('inquiry-weekend-btn')?.addEventListener('click', () => this.setInquiryType('weekend'));

        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-contact-form-trigger]');
            if (trigger) { e.preventDefault(); this.openModal(); return; }

            const direct = e.target.closest('[data-contact-form-direct]');
            if (direct) { e.preventDefault(); this.openDirect(null, direct.dataset.prefillContext); return; }

            const inquiry = e.target.closest('[data-contact-form-inquiry]');
            if (inquiry) { e.preventDefault(); this.openDirect(inquiry.dataset.prefillAge); return; }
        });
    }

    openModal() {
        this.selectedDate = null;
        this.selectedTime = null;
        this.inquiryContext = null;
        this.currentMonth = new Date();
        this.currentMonth.setDate(1);
        // Show modal and step FIRST so any render error doesn't block opening
        document.getElementById('time-slots-container').classList.add('hidden');
        document.getElementById('back-to-calendar').classList.remove('hidden');
        this.showStep('calendar');
        document.getElementById('contact-form-modal').style.display = 'flex';
        document.body.style.overflow = 'hidden';
        try { this.renderCalendar(); } catch(e) { console.error('Calendar render error:', e); }
    }

    openDirect(prefillAge, context) {
        this.selectedDate = null;
        this.selectedTime = null;
        this.inquiryContext = context || null;
        document.getElementById('selected-time-display').textContent = context || '';
        document.getElementById('back-to-calendar').classList.add('hidden');
        document.getElementById('contact-form').reset();
        this.setInquiryType(context === 'Weekend Inquiry' ? 'weekend' : 'weekday');
        if (prefillAge) document.getElementById('form-age').value = prefillAge;
        this.showStep('form');
        document.getElementById('contact-form-modal').style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        document.getElementById('contact-form-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('back-to-calendar').classList.remove('hidden');
    }

    setInquiryType(type) {
        const wdBtn = document.getElementById('inquiry-weekday-btn');
        const weBtn = document.getElementById('inquiry-weekend-btn');
        const input = document.getElementById('inquiry-type');
        if (!wdBtn || !weBtn || !input) return;
        const active = 'flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all bg-white text-primary shadow';
        const inactive = 'flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all text-gray-400';
        if (type === 'weekend') {
            wdBtn.className = inactive;
            weBtn.className = active;
            input.value = 'Weekend Inquiry';
        } else {
            wdBtn.className = active;
            weBtn.className = inactive;
            input.value = 'Weekday Inquiry';
        }
    }

    showStep(step) {
        document.getElementById('step-calendar').classList.toggle('hidden', step !== 'calendar');
        document.getElementById('step-form').classList.toggle('hidden', step !== 'form');
    }

    changeMonth(dir) {
        this.currentMonth.setMonth(this.currentMonth.getMonth() + dir);
        this.selectedDate = null;
        this.renderCalendar();
        document.getElementById('time-slots-container').classList.add('hidden');
    }

    dateKey(d) {
        return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    }

    renderCalendar() {
        const grid = document.getElementById('calendar-grid');
        const label = document.getElementById('month-year-label');
        const today = new Date(); today.setHours(0,0,0,0);

        const year = this.currentMonth.getFullYear();
        const month = this.currentMonth.getMonth();
        const selectedKey = this.selectedDate ? this.dateKey(this.selectedDate) : null;

        label.textContent = this.currentMonth.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Disable prev button if already at current month
        const prevBtn = document.getElementById('prev-month');
        const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
        prevBtn.disabled = isCurrentMonth;
        prevBtn.style.opacity = isCurrentMonth ? '0.3' : '1';
        prevBtn.style.cursor = isCurrentMonth ? 'not-allowed' : 'pointer';

        let html = Array(firstDay).fill('<div></div>').join('');

        for (let d = 1; d <= daysInMonth; d++) {
            const date = new Date(year, month, d);
            const key = this.dateKey(date);
            const isPast = date < today;
            const isToday = key === this.dateKey(today);
            const isSelected = key === selectedKey;

            let cls = 'h-9 w-full rounded-xl text-sm font-medium flex items-center justify-center transition-all select-none ';
            if (isPast) {
                cls += 'text-on-surface opacity-25 cursor-not-allowed';
            } else if (isSelected) {
                cls += 'bg-primary text-on-primary cursor-pointer';
            } else if (isToday) {
                cls += 'border-2 border-primary text-primary hover:bg-primary/10 cursor-pointer';
            } else {
                cls += 'text-on-surface hover:bg-surface-container cursor-pointer';
            }

            const selectable = isPast ? '' : `data-key="${key}" data-y="${year}" data-m="${month}" data-d="${d}"`;
            html += `<div class="${cls}" ${selectable}>${d}</div>`;
        }

        grid.innerHTML = html;

        grid.querySelectorAll('[data-key]').forEach(cell => {
            cell.addEventListener('click', () => {
                const d = new Date(+cell.dataset.y, +cell.dataset.m, +cell.dataset.d);
                this.selectDate(d);
            });
        });
    }

    selectDate(date) {
        this.selectedDate = date;
        this.selectedTime = null;
        this.renderCalendar();
        this.renderTimeSlots(date);
        document.getElementById('time-slots-container').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('time-slots-container').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
    }

    renderTimeSlots(date) {
        const label = document.getElementById('time-slots-label');
        const grid = document.getElementById('time-slots-grid');

        label.textContent = date.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });

        const slots = [
            '9:00 AM','9:30 AM','10:00 AM','10:30 AM',
            '11:00 AM','11:30 AM','1:00 PM','1:30 PM',
            '2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM'
        ];

        grid.innerHTML = slots.map(t => `
            <button type="button" data-time="${t}"
                class="time-slot-btn px-2 py-2.5 rounded-xl border border-outline text-sm font-medium text-on-surface
                       hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                ${t}
            </button>
        `).join('');

        grid.querySelectorAll('.time-slot-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectTime(btn.dataset.time, btn));
        });
    }

    selectTime(time, btn) {
        this.selectedTime = time;

        document.querySelectorAll('.time-slot-btn').forEach(b => {
            b.classList.remove('bg-primary','text-on-primary','border-primary');
            b.classList.add('border-outline','text-on-surface');
        });
        btn.classList.add('bg-primary','text-on-primary','border-primary');
        btn.classList.remove('border-outline','text-on-surface');

        setTimeout(() => {
            const dateStr = this.selectedDate.toLocaleDateString('en-CA', {
                weekday: 'short', month: 'long', day: 'numeric', year: 'numeric'
            });
            document.getElementById('selected-time-display').textContent = `${dateStr} · ${time}`;
            document.getElementById('back-to-calendar').classList.remove('hidden');
            document.getElementById('contact-form').reset();
            this.setInquiryType('weekday');
            this.showStep('form');
        }, 280);
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const name    = document.getElementById('form-name').value;
        const email   = document.getElementById('form-email').value;
        const phone   = document.getElementById('form-phone').value;
        const age     = document.getElementById('form-age').value || 'Not specified';
        const message = document.getElementById('form-message').value || 'No specific questions';

        const inquiryType = document.getElementById('inquiry-type')?.value || 'Weekday Inquiry';

        const tourSlot = this.selectedDate
            ? `${this.selectedDate.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at ${this.selectedTime}`
            : 'To be discussed';

        const whatsappMessage = `Hello! I'd like to get in touch with Marigold Home Daycare.

*Inquiry Type:* ${inquiryType}

*Requested Tour Slot:*
${tourSlot}

*Contact Information:*
Name: ${name}
Email: ${email}
Phone: ${phone}

*Child's Age:* ${age}

*Questions/Comments:*
${message}

Please confirm the tour. Thank you!`.trim();

        window.open(`https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
        this.closeModal();
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Marigold Home Daycare loaded');

    // Initialize contact form modal
    const contactFormModal = new ContactFormModal();
    window.contactFormModal = contactFormModal;

    // Initialize parallax manager
    const parallaxManager = new ParallaxManager();
    window.parallaxManager = parallaxManager;

    // Initialize page transition manager
    const transitionManager = new PageTransitionManager();
    window.transitionManager = transitionManager;

    // Initialize features
    setupAccordions();
    setupSmoothScroll();
    setupHeaderScroll();
    setupMobileMenuClose();
    setupScrollReveal();
    setupCounterAnimation();
    setupMobileStickyCTA();
});

// ============================================
// MOBILE STICKY CTA BAR
// ============================================

function setupMobileStickyCTA() {
    if (window.matchMedia('(min-width: 768px)').matches) return;

    const bar = document.createElement('div');
    bar.id = 'mobile-sticky-cta';
    bar.style.cssText = [
        'position:fixed',
        'bottom:0',
        'left:0',
        'right:0',
        'z-index:49',
        'padding:10px 16px',
        'padding-bottom:max(10px,env(safe-area-inset-bottom))',
    ].join(';');

    bar.innerHTML = `
        <div style="
            background:#4c6455;
            border-radius:16px;
            padding:12px 16px;
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            box-shadow:0 8px 32px rgba(76,100,85,0.35);
        ">
            <div style="min-width:0;">
                <p style="font-weight:700;font-size:13px;color:white;margin:0;line-height:1.3;">Book a tour today</p>
                <p style="font-size:11px;color:rgba(255,255,255,0.72);margin:0;line-height:1.3;">marigold · Open 7 days a week</p>
            </div>
            <button data-contact-form-trigger style="
                background:white;
                color:#4c6455;
                padding:10px 18px;
                border-radius:9999px;
                font-weight:700;
                font-size:13px;
                border:none;
                cursor:pointer;
                flex-shrink:0;
                font-family:inherit;
                white-space:nowrap;
            ">Get in touch</button>
        </div>
    `;

    document.body.appendChild(bar);

    // Compensate body for bar height
    const main = document.querySelector('main');
    if (main) main.style.paddingBottom = '84px';

    // Hide near footer
    let hideTimer;
    window.addEventListener('scroll', () => {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            const nearBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 250;
            bar.style.opacity = nearBottom ? '0' : '1';
            bar.style.transform = nearBottom ? 'translateY(12px)' : 'translateY(0)';
            bar.style.pointerEvents = nearBottom ? 'none' : 'all';
        }, 50);
    }, { passive: true });
}

// ============================================
// VIDEO TOUR — INLINE AUTOPLAY + MODAL
// Video file: assets/videos/tour.mp4
// ============================================

// --- Inline autoplay on scroll ---

(function setupVideoAutoplay() {
    const section = document.getElementById('video-section');
    if (!section) return;

    let autoplayTimer = null;
    let hasAutoplayed = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAutoplayed) {
                // Start 2-second countdown when section enters view
                autoplayTimer = setTimeout(() => {
                    triggerInlineAutoplay();
                    hasAutoplayed = true;
                    observer.disconnect(); // fire only once
                }, 2000);
            } else {
                // User scrolled away before timer fired — cancel
                if (autoplayTimer) {
                    clearTimeout(autoplayTimer);
                    autoplayTimer = null;
                }
            }
        });
    }, { threshold: 0.35 });

    observer.observe(section);
})();

function triggerInlineAutoplay() {
    const inlineVideo = document.getElementById('tour-video-inline');
    const poster     = document.getElementById('video-poster');
    const badge      = document.getElementById('sound-badge');

    if (!inlineVideo) return;

    inlineVideo.play()
        .then(() => {
            // Crossfade: video in, poster out
            inlineVideo.classList.add('visible');
            if (poster) poster.classList.add('faded');
            if (badge)  badge.classList.remove('hidden');
        })
        .catch(() => {
            // Browser blocked autoplay — leave poster visible
        });
}

// --- Modal (click for full sound) ---

function openVideoTour() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('tour-video');
    if (!modal || !video) return;

    // Pause the inline version while modal is open
    const inlineVideo = document.getElementById('tour-video-inline');
    if (inlineVideo) inlineVideo.pause();

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    video.currentTime = 0;
    video.play().catch(() => {});
}

function closeVideoTour(event) {
    if (event && event.target !== document.getElementById('video-modal') && !event.target.closest('button')) {
        return;
    }
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('tour-video');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
    // Resume inline video after modal closes
    const inlineVideo = document.getElementById('tour-video-inline');
    if (inlineVideo && inlineVideo.classList.contains('visible')) {
        inlineVideo.play().catch(() => {});
    }
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('video-modal');
        if (modal && !modal.classList.contains('hidden')) {
            closeVideoTour({ target: modal });
        }
    }
});

// ============================================
// STAT COUNTER ANIMATION
// ============================================

function setupCounterAnimation() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
    const target = parseFloat(el.dataset.countTo);
    const suffix = el.dataset.countSuffix || '';
    const prefix = el.dataset.countPrefix || '';
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = prefix + current + suffix;
        if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

function setupScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const siblings = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal-on-scroll')) : [];
                const idx = siblings.indexOf(el);
                el.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
                el.classList.add('revealed');
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.card, .accordion-item, [data-reveal]').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });
}

// ============================================
// FAQ CATEGORY FILTER
// ============================================

function filterFAQ(category) {
    document.querySelectorAll('.faq-filter-pill').forEach(p => {
        p.classList.toggle('faq-pill-active', p.dataset.filter === category);
    });

    const items = document.querySelectorAll('.accordion-item[data-category]');
    const headers = document.querySelectorAll('.faq-section-header');

    items.forEach(item => {
        const show = category === 'all' || item.dataset.category === category;
        item.style.display = show ? '' : 'none';
        if (!show) item.classList.remove('active');
    });

    headers.forEach(header => {
        const cat = header.dataset.headerFor;
        const anyVisible = [...items].some(i => i.dataset.category === cat && (category === 'all' || category === cat));
        header.style.display = anyVisible ? '' : 'none';
    });
}

// ============================================
// RATE TABS (Weekday / Weekend switcher)
// ============================================

function switchRateTab(tab) {
    const tabs = ['weekday', 'weekend'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        const panel = document.getElementById(`panel-${t}`);
        if (!btn || !panel) return;

        if (t === tab) {
            btn.classList.add('rate-tab-active');
            panel.classList.remove('hidden');
        } else {
            btn.classList.remove('rate-tab-active');
            panel.classList.add('hidden');
        }
    });
}
