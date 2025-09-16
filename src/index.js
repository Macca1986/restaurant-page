import './styles/main.css';
import createHomeContent from './home.js';
import createMenuContent from './menu.js';
import createAboutContent from './about.js';

class RestaurantApp {
    constructor() {
        this.currentTab = 'home';
        this.contentDiv = document.getElementById('content');
        this.navButtons = document.querySelectorAll('.nav-button');
        
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.loadContent('home');
    }
    
    setupNavigation() {
        this.navButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchTab(tab);
            });
            
            // Add keyboard navigation
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const tab = e.target.dataset.tab;
                    this.switchTab(tab);
                }
            });
        });
    }
    
    switchTab(tabName) {
        if (this.currentTab === tabName) return;
        
        // Update active button
        this.navButtons.forEach(button => {
            button.classList.remove('active');
            if (button.dataset.tab === tabName) {
                button.classList.add('active');
            }
        });
        
        // Load new content
        this.loadContent(tabName);
        this.currentTab = tabName;
    }
    
    loadContent(tabName) {
        // Clear current content
        this.contentDiv.innerHTML = '';
        
        // Create new content based on tab
        let content;
        switch(tabName) {
            case 'home':
                content = createHomeContent();
                break;
            case 'menu':
                content = createMenuContent();
                break;
            case 'about':
                content = createAboutContent();
                break;
            default:
                content = createHomeContent();
        }
        
        // Add content with animation
        this.contentDiv.appendChild(content);
        
        // Trigger animation
        setTimeout(() => {
            content.classList.add('content-enter-active');
        }, 10);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RestaurantApp();
});
