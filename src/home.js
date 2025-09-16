function createHomeContent() {
    const homeDiv = document.createElement('div');
    homeDiv.className = 'content-enter';
    
    homeDiv.innerHTML = `
        <section class="hero-section">
            <div class="hero-content">
                <h1>Welcome to Bella Vista</h1>
                <p class="hero-subtitle">Where culinary artistry meets elegant dining</p>
                <div class="hero-image-placeholder">
                    <p>Hero Image Placeholder</p>
                </div>
            </div>
        </section>
        
        <section class="featured-section">
            <h2>Featured Dishes</h2>
            <div class="featured-grid">
                <div class="featured-item">
                    <div class="image-placeholder">Dish 1</div>
                    <h3>Signature Pasta</h3>
                    <p>Handcrafted pasta with seasonal ingredients</p>
                </div>
                <div class="featured-item">
                    <div class="image-placeholder">Dish 2</div>
                    <h3>Grilled Salmon</h3>
                    <p>Fresh Atlantic salmon with herb butter</p>
                </div>
                <div class="featured-item">
                    <div class="image-placeholder">Dish 3</div>
                    <h3>Artisan Dessert</h3>
                    <p>House-made tiramisu with espresso</p>
                </div>
            </div>
        </section>
        
        <section class="cta-section">
            <h2>Reserve Your Table</h2>
            <p>Experience fine dining at its finest. Book your table today.</p>
            <button class="cta-button">Make Reservation</button>
        </section>
    `;
    
    return homeDiv;
}

export default createHomeContent;
