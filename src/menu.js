function createMenuContent() {
    const menuDiv = document.createElement('div');
    menuDiv.className = 'content-enter';
    
    menuDiv.innerHTML = `
        <section class="menu-header">
            <h1>Our Menu</h1>
            <p>Carefully crafted dishes using the finest ingredients</p>
        </section>
        
        <section class="menu-categories">
            <div class="menu-category">
                <h2>Appetizers</h2>
                <div class="menu-items">
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Bruschetta Trio</h3>
                            <p>Fresh tomatoes, basil, and mozzarella on artisan bread</p>
                        </div>
                        <span class="price">$14</span>
                    </div>
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Seared Scallops</h3>
                            <p>Pan-seared scallops with citrus reduction</p>
                        </div>
                        <span class="price">$18</span>
                    </div>
                </div>
            </div>
            
            <div class="menu-category">
                <h2>Main Courses</h2>
                <div class="menu-items">
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Filet Mignon</h3>
                            <p>8oz tenderloin with roasted vegetables and red wine sauce</p>
                        </div>
                        <span class="price">$32</span>
                    </div>
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Lobster Risotto</h3>
                            <p>Creamy arborio rice with fresh lobster and truffle oil</p>
                        </div>
                        <span class="price">$28</span>
                    </div>
                </div>
            </div>
            
            <div class="menu-category">
                <h2>Desserts</h2>
                <div class="menu-items">
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Chocolate Soufflé</h3>
                            <p>Warm chocolate soufflé with vanilla ice cream</p>
                        </div>
                        <span class="price">$12</span>
                    </div>
                    <div class="menu-item">
                        <div class="item-info">
                            <h3>Tiramisu</h3>
                            <p>Classic Italian dessert with espresso and mascarpone</p>
                        </div>
                        <span class="price">$10</span>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    return menuDiv;
}

export default createMenuContent;
