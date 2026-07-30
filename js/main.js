// ============================================
// Global State Management
// ============================================
const AppState = {
    theme: localStorage.getItem('theme') || 'light',
    currentModule: null,
    isAnimating: false,
    animationSpeed: 500
};

// ============================================
// Theme Management
// ============================================
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }

    init() {
        this.applyTheme(AppState.theme);
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(AppState.theme);
        localStorage.setItem('theme', AppState.theme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }
}

// ============================================
// Navigation Management
// ============================================
class NavigationManager {
    constructor() {
        this.sidebar = document.getElementById('sidebar');
        this.menuToggle = document.getElementById('menuToggle');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.dashboard = document.getElementById('dashboard');
        this.moduleContainer = document.getElementById('moduleContainer');
        this.challengeContainer = document.getElementById('challengeContainer');
        this.init();
    }

    init() {
        // Navigation link clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Logo click - go back to dashboard
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.style.cursor = 'pointer';
            logo.addEventListener('click', () => this.showDashboard());
        }

        // Mobile menu toggle
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 968) {
                if (!this.sidebar.contains(e.target) && !e.target.closest('.mobile-menu-btn')) {
                    this.sidebar.classList.remove('active');
                }
            }
        });

        // Add mobile menu button if not exists
        this.createMobileMenuButton();
    }

    createMobileMenuButton() {
        if (window.innerWidth <= 968 && !document.querySelector('.mobile-menu-btn')) {
            const btn = document.createElement('button');
            btn.className = 'mobile-menu-btn';
            btn.innerHTML = '☰';
            btn.addEventListener('click', () => this.toggleMobileMenu());
            document.body.appendChild(btn);
        }
    }

    toggleMobileMenu() {
        this.sidebar.classList.toggle('active');
    }

    showDashboard() {
        // Clear all active nav links
        this.navLinks.forEach(l => l.classList.remove('active'));
        
        // Hide module and challenge containers
        this.moduleContainer.style.display = 'none';
        this.moduleContainer.classList.remove('active');
        this.challengeContainer.style.display = 'none';
        
        // Show dashboard
        this.dashboard.style.display = 'block';
        this.dashboard.classList.add('active');
        
        // Reset current module
        AppState.currentModule = null;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Close mobile menu if open
        if (window.innerWidth <= 968) {
            this.sidebar.classList.remove('active');
        }
    }

    handleNavigation(e) {
        e.preventDefault();
        const link = e.currentTarget;
        const module = link.getAttribute('data-module');

        // Update active state
        this.navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Close mobile menu
        if (window.innerWidth <= 968) {
            this.sidebar.classList.remove('active');
        }

        // Load module
        this.loadModule(module);
    }

    loadModule(moduleName) {
        AppState.currentModule = moduleName;

        // Hide all containers - IMPORTANT: Hide dashboard when viewing modules!
        this.dashboard.classList.remove('active');
        this.dashboard.style.display = 'none';
        this.moduleContainer.style.display = 'none';
        this.moduleContainer.classList.remove('active');
        this.challengeContainer.style.display = 'none';

        if (moduleName === 'challenge') {
            this.challengeContainer.style.display = 'block';
            if (window.ChallengeMode) {
                window.ChallengeMode.init();
            }
        } else {
            this.moduleContainer.style.display = 'block';
            this.moduleContainer.classList.add('active');
            this.loadModuleContent(moduleName);
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    loadModuleContent(moduleName) {
        // Clear previous content
        this.moduleContainer.innerHTML = '';

        // Route to appropriate module
        switch (moduleName) {
            case 'avl':
                if (window.AVLTree) {
                    window.AVLTree.init(this.moduleContainer);
                }
                break;
            case 'bst':
                if (window.BSTTree) {
                    window.BSTTree.init(this.moduleContainer);
                }
                break;
            case 'linkedlist':
                if (window.LinkedListViz) {
                    window.LinkedListViz.init(this.moduleContainer);
                }
                break;
            case 'doublylinkedlist':
                if (window.DoublyLinkedListViz) {
                    window.DoublyLinkedListViz.init(this.moduleContainer);
                }
                break;
            case 'circularlinkedlist':
                if (window.CircularLinkedListViz) {
                    window.CircularLinkedListViz.init(this.moduleContainer);
                }
                break;
            case 'stack':
                if (window.StackQueueViz) {
                    window.StackQueueViz.init(this.moduleContainer);
                }
                break;
            case 'bubble':
                if (window.BubbleSort) {
                    window.BubbleSort.init(this.moduleContainer);
                }
                break;
            case 'quick':
                if (window.QuickSort) {
                    window.QuickSort.init(this.moduleContainer);
                }
                break;
            case 'merge':
                if (window.MergeSort) {
                    window.MergeSort.init(this.moduleContainer);
                }
                break;
            case 'insertion':
                if (window.InsertionSort) {
                    window.InsertionSort.init(this.moduleContainer);
                }
                break;
            case 'selection':
                if (window.SelectionSort) {
                    window.SelectionSort.init(this.moduleContainer);
                }
                break;
            case 'binary':
                if (window.BinarySearch) {
                    window.BinarySearch.init(this.moduleContainer);
                }
                break;
            case 'linear':
                if (window.LinearSearch) {
                    window.LinearSearch.init(this.moduleContainer);
                }
                break;
            default:
                this.showComingSoon(moduleName);
        }
    }

    showComingSoon(moduleName) {
        this.moduleContainer.innerHTML = `
            <div class="visualization-wrapper" style="text-align: center; padding: 4rem;">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">🚧 Coming Soon</h2>
                <p style="font-size: 1.2rem; color: var(--text-secondary);">
                    The <strong>${this.getModuleName(moduleName)}</strong> module is under development.
                </p>
                <p style="margin-top: 2rem; color: var(--text-tertiary);">
                    Check back soon for interactive visualizations!
                </p>
            </div>
        `;
    }

    getModuleName(key) {
        const names = {
            'linkedlist': 'Linked Lists',
            'stack': 'Stacks & Queues',
            'quick': 'Quick Sort',
            'merge': 'Merge Sort',
            'insertion': 'Insertion Sort',
            'linear': 'Linear Search'
        };
        return names[key] || key.toUpperCase();
    }
}

// ============================================
// Animation Observer (for scroll animations)
// ============================================
class AnimationObserver {
    constructor() {
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, observerOptions);

        // Observe all elements with data-aos attribute
        document.querySelectorAll('[data-aos]').forEach(el => {
            observer.observe(el);
        });
    }
}

// ============================================
// Utility Functions
// ============================================
const Utils = {
    // Generate random array
    generateRandomArray(size, min = 1, max = 100) {
        return Array.from({ length: size }, () => 
            Math.floor(Math.random() * (max - min + 1)) + min
        );
    },

    // Sleep function for animations
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    // Shuffle array
    shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },

    // Format number with commas
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    // Calculate animation speed based on slider value (1-100)
    calculateSpeed(sliderValue) {
        // Inverse relationship: higher slider value = faster animation = lower delay
        return 1000 - (sliderValue * 9);
    },

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: var(--accent-primary);
            color: white;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;

        if (type === 'error') {
            notification.style.background = '#ef4444';
        } else if (type === 'success') {
            notification.style.background = '#10b981';
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Validate number input
    validateNumberInput(value, min, max) {
        const num = parseInt(value);
        if (isNaN(num)) {
            this.showNotification('Please enter a valid number', 'error');
            return null;
        }
        if (num < min || num > max) {
            this.showNotification(`Number must be between ${min} and ${max}`, 'error');
            return null;
        }
        return num;
    }
};

// ============================================
// Initialize App
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    new ThemeManager();
    new NavigationManager();
    new AnimationObserver();

    // Add CSS for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);

    console.log('🚀 DSA Learning Platform Initialized');
});

// Export for use in other modules
window.AppState = AppState;
window.Utils = Utils;
