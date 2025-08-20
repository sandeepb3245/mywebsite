// EduGlobal Consultancy - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // Smooth Scrolling for Navigation Links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Form Handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data properly by targeting specific elements
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const phoneField = document.getElementById('phone');
            const countryField = document.getElementById('country');
            const courseField = document.getElementById('course');
            const messageField = document.getElementById('message');
            
            const formData = {
                name: nameField ? nameField.value.trim() : '',
                email: emailField ? emailField.value.trim() : '',
                phone: phoneField ? phoneField.value.trim() : '',
                country: countryField ? countryField.value : '',
                course: courseField ? courseField.value.trim() : '',
                message: messageField ? messageField.value.trim() : ''
            };
            
            // Basic form validation
            if (!formData.name || !formData.email || !formData.phone) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                showNotification('Thank you! Your message has been sent. We\'ll contact you soon.', 'success');
                this.reset();
            }, 2000);
        });
    }

    // Newsletter Subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const submitBtn = newsletterForm.querySelector('.btn');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (!email) {
                showNotification('Please enter your email address.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate subscription
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('Successfully subscribed to our newsletter!', 'success');
                emailInput.value = '';
            }, 1500);
        });
    }

    // Fix dropdown functionality
    const countrySelect = document.getElementById('country');
    if (countrySelect) {
        // Remove any custom styling that might interfere
        countrySelect.style.appearance = 'auto';
        countrySelect.style.webkitAppearance = 'auto';
        countrySelect.style.mozAppearance = 'auto';
        
        // Add click event to ensure it opens
        countrySelect.addEventListener('click', function() {
            this.focus();
        });
        
        // Add change event for feedback
        countrySelect.addEventListener('change', function() {
            console.log('Country selected:', this.value);
        });
    }

    // Live Chat Button
    const liveChatButton = document.querySelector('.live-chat-button');
    if (liveChatButton) {
        liveChatButton.addEventListener('click', function() {
            showChatModal();
        });
    }

    // Service Cards Learn More Buttons
    const serviceButtons = document.querySelectorAll('.service-card .btn');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceCard = this.closest('.service-card');
            const serviceName = serviceCard.querySelector('h3').textContent;
            showServiceModal(serviceName);
        });
    });

    // Destination Explore Buttons
    const destinationButtons = document.querySelectorAll('.destination-card .btn');
    destinationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const destinationCard = this.closest('.destination-card');
            const countryName = destinationCard.querySelector('h3').textContent;
            showDestinationModal(countryName);
        });
    });

    // Blog Read More Buttons
    const blogButtons = document.querySelectorAll('.blog-card .btn');
    blogButtons.forEach(button => {
        button.addEventListener('click', function() {
            const blogCard = this.closest('.blog-card');
            const blogTitle = blogCard.querySelector('h3').textContent;
            showBlogModal(blogTitle);
        });
    });

    // Hero CTA Buttons
    const heroButtons = document.querySelectorAll('.hero-cta .btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Start Your Journey')) {
                scrollToSection('#services');
            } else if (this.textContent.includes('Book Free Consultation')) {
                scrollToSection('#contact');
            }
        });
    });

    // Header CTA Button
    const headerCTAButton = document.querySelector('.cta-btn');
    if (headerCTAButton) {
        headerCTAButton.addEventListener('click', function() {
            scrollToSection('#contact');
        });
    }

    // Scroll to Top Button
    createScrollToTopButton();

    // Animate elements on scroll
    observeElements();

    // Initialize partner logos infinite scroll
    initializePartnerLogosScroll();
});

// Utility Functions

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--color-success)' : type === 'error' ? 'var(--color-error)' : 'var(--color-info)'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function scrollToSection(selector) {
    const targetSection = document.querySelector(selector);
    if (targetSection) {
        const headerHeight = document.querySelector('.main-header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function showServiceModal(serviceName) {
    const serviceInfo = {
        'Education Counseling': 'Our expert counselors provide personalized guidance to help you choose the right course and university based on your academic background, career goals, and preferences. We analyze your profile and suggest the best-fit institutions worldwide.',
        'University Applications': 'We provide complete assistance with university applications, including document preparation, essay writing, application tracking, and submission. Our team ensures your application stands out with compelling personal statements and properly formatted documents.',
        'Visa Processing': 'Our visa experts guide you through the entire visa application process with a 99% success rate. We handle documentation, interview preparation, and provide ongoing support until you receive your visa.',
        'Scholarship Assistance': 'We help identify and apply for various scholarships and financial aid opportunities. Our database includes merit-based, need-based, and country-specific scholarships to reduce your education costs.',
        'Test Preparation': 'Comprehensive coaching for IELTS, TOEFL, GRE, GMAT, and other standardized tests. Our experienced trainers provide personalized study plans, practice tests, and proven strategies to achieve your target scores.',
        'Post-Arrival Support': 'Complete support for accommodation, airport pickup, and settling in your new country. We help with bank account opening, phone connections, and orientation to ensure a smooth transition.'
    };
    
    showModal('Service Details', serviceInfo[serviceName] || 'More information about this service coming soon.');
}

function showDestinationModal(countryName) {
    const countryInfo = {
        'USA': 'The United States offers world-class universities, cutting-edge research opportunities, and diverse academic programs. Home to Ivy League institutions and leading technology companies. Popular programs include Engineering, Business, Computer Science, and Medicine.',
        'UK': 'The United Kingdom provides shorter program durations, rich academic history, and globally recognized degrees. Perfect for students seeking quality education in historic settings. Known for excellent programs in Law, Business, Arts, and Sciences.',
        'Canada': 'Canada offers immigration-friendly policies, affordable education, and high quality of life. Known for its welcoming environment and excellent post-study work opportunities. Strong in Engineering, Healthcare, Business, and Environmental Sciences.',
        'Australia': 'Australia provides excellent work opportunities, multicultural environment, and outstanding lifestyle. Known for its world-class universities and beautiful landscapes. Popular for Business, Engineering, Medicine, and Marine Sciences.',
        'Germany': 'Germany offers tuition-free education, strong economy, and engineering excellence. Perfect for students interested in technology and innovation. Leading programs in Engineering, Automotive, Manufacturing, and Research.',
        'New Zealand': 'New Zealand provides a safe environment, innovative teaching methods, and excellent work opportunities in a stunning natural setting. Known for Agriculture, Environmental Studies, Tourism, and Film Studies.'
    };
    
    showModal(`Study in ${countryName}`, countryInfo[countryName] || 'More information about studying in this country coming soon.');
}

function showBlogModal(blogTitle) {
    const blogContent = {
        'Top 10 Universities in USA for Indian Students 2025': 'Discover the best American universities offering excellent programs for international students. This comprehensive guide covers admission requirements, tuition fees, scholarship opportunities, and campus life at top institutions like MIT, Harvard, Stanford, and more.',
        'Canada Study Visa Requirements: Complete Guide': 'Everything you need to know about Canadian student visa application process. Learn about required documents, financial requirements, processing times, and tips for a successful visa application.',
        'Scholarship Opportunities in Australia for 2025': 'Explore various scholarship programs available for international students in Australia. From government scholarships to university-specific grants, find funding opportunities that match your academic profile and field of study.'
    };
    
    showModal('Blog Post', blogContent[blogTitle] || `You clicked on: "${blogTitle}". This would normally open the full blog post. Stay tuned for more detailed articles about studying abroad!`);
}

function showChatModal() {
    const modalHTML = `
        <div class="chat-modal">
            <div class="chat-header">
                <h3><i class="fas fa-comments"></i> Live Chat</h3>
                <button class="chat-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages">
                <div class="chat-message chat-message--bot">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <p>Hello! I'm here to help you with your study abroad questions. How can I assist you today?</p>
                    </div>
                </div>
            </div>
            <div class="chat-input">
                <input type="text" placeholder="Type your message..." class="chat-input-field">
                <button class="chat-send"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    
    showModal('Live Chat', modalHTML, true);
    
    // Initialize chat functionality
    setTimeout(() => {
        initializeChat();
    }, 100);
}

function initializeChat() {
    const chatInput = document.querySelector('.chat-input-field');
    const chatSend = document.querySelector('.chat-send');
    const chatMessages = document.querySelector('.chat-messages');
    
    if (chatInput && chatSend && chatMessages) {
        const sendMessage = () => {
            const message = chatInput.value.trim();
            if (message) {
                // Add user message
                const userMessage = document.createElement('div');
                userMessage.className = 'chat-message chat-message--user';
                userMessage.innerHTML = `
                    <div class="message-content">
                        <p>${message}</p>
                    </div>
                    <div class="message-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                `;
                chatMessages.appendChild(userMessage);
                
                chatInput.value = '';
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                // Simulate bot response based on message content
                setTimeout(() => {
                    let botResponse = "Thank you for your message! Our expert counselors will get back to you shortly. Or You can also call us at +91 93982 44857 for immediate assistance.";
                    
                    if (message.toLowerCase().includes('visa')) {
                        botResponse = "For visa-related queries, we have a 99% success rate. Our visa experts can guide you through the entire process. Would you like to book a consultation?";
                    } else if (message.toLowerCase().includes('scholarship')) {
                        botResponse = "We help students find and apply for various scholarships. Our database includes merit-based and need-based options. Let me connect you with our scholarship specialist.";
                    } else if (message.toLowerCase().includes('usa') || message.toLowerCase().includes('america')) {
                        botResponse = "The USA has excellent universities and research opportunities. We have partnerships with top institutions. Would you like information about specific programs?";
                    } else if (message.toLowerCase().includes('canada')) {
                        botResponse = "Canada offers great immigration opportunities and quality education. Our success rate for Canadian applications is excellent. Let's discuss your academic background.";
                    }
                    
                    const botMessage = document.createElement('div');
                    botMessage.className = 'chat-message chat-message--bot';
                    botMessage.innerHTML = `
                        <div class="message-avatar">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="message-content">
                            <p>${botResponse}</p>
                        </div>
                    `;
                    chatMessages.appendChild(botMessage);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 1000);
            }
        };
        
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function showModal(title, content, isHTML = false) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                ${isHTML ? content : `<p>${content}</p>`}
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    const modalContent = modal.querySelector('.modal');
    modalContent.style.cssText = `
        background: var(--color-surface);
        border-radius: 12px;
        max-width: 500px;
        width: 100%;
        max-height: 80vh;
        overflow: hidden;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        padding: 20px;
        border-bottom: 1px solid var(--color-border);
        display: flex;
        align-items: center;
        justify-content: space-between;
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = `
        padding: 20px;
        max-height: 60vh;
        overflow-y: auto;
    `;
    
    const closeButton = modal.querySelector('.modal-close');
    closeButton.style.cssText = `
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        color: var(--color-text-secondary);
    `;
    
    // Add chat-specific styles if it's a chat modal
    if (title === 'Live Chat') {
        const chatMessages = modal.querySelector('.chat-messages');
        const chatInput = modal.querySelector('.chat-input');
        
        if (chatMessages) {
            chatMessages.style.cssText = `
                height: 300px;
                overflow-y: auto;
                padding: 10px;
                background: var(--color-background);
                margin-bottom: 10px;
                border-radius: 8px;
            `;
        }
        
        if (chatInput) {
            chatInput.style.cssText = `
                display: flex;
                gap: 10px;
            `;
            
            const inputField = chatInput.querySelector('.chat-input-field');
            const sendButton = chatInput.querySelector('.chat-send');
            
            if (inputField) {
                inputField.style.cssText = `
                    flex: 1;
                    padding: 10px;
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    background: var(--color-surface);
                `;
            }
            
            if (sendButton) {
                sendButton.style.cssText = `
                    background: var(--color-primary);
                    color: white;
                    border: none;
                    padding: 10px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                `;
            }
        }
        
        // Style chat messages
        const chatMessageStyles = `
            .chat-message {
                display: flex;
                margin-bottom: 15px;
                align-items: flex-start;
                gap: 10px;
            }
            .chat-message--user {
                flex-direction: row-reverse;
            }
            .message-avatar {
                width: 35px;
                height: 35px;
                border-radius: 50%;
                background: var(--color-primary);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 14px;
                flex-shrink: 0;
            }
            .chat-message--user .message-avatar {
                background: var(--color-secondary);
                color: var(--color-text);
            }
            .message-content {
                background: var(--color-surface);
                padding: 10px 15px;
                border-radius: 18px;
                max-width: 80%;
                border: 1px solid var(--color-border);
            }
            .message-content p {
                margin: 0;
            }
            .chat-message--user .message-content {
                background: var(--color-primary);
                color: white;
                border-color: var(--color-primary);
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = chatMessageStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

function createScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    
    document.body.appendChild(scrollButton);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe service cards
    document.querySelectorAll('.service-card, .destination-card, .testimonial-card, .blog-card, .feature-item').forEach(el => {
        observer.observe(el);
    });
}

function initializePartnerLogosScroll() {
    const partnerLogos = document.querySelector('.partner-logos');
    if (partnerLogos) {
        // Clone the logos to create infinite scroll effect
        const logosClone = partnerLogos.cloneNode(true);
        partnerLogos.parentNode.appendChild(logosClone);
    }
}