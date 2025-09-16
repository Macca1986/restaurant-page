function createAboutContent() {
    const aboutDiv = document.createElement('div');
    aboutDiv.className = 'content-enter';
    
    aboutDiv.innerHTML = `
        <section class="about-header">
            <h1>About Bella Vista</h1>
            <p>Our story of passion, tradition, and culinary excellence</p>
        </section>
        
        <section class="about-story">
            <div class="story-content">
                <h2>Our Story</h2>
                <p>Founded in 2015, Bella Vista has been serving exceptional cuisine in the heart of the city. Our commitment to using locally sourced ingredients and traditional cooking methods has made us a beloved destination for food enthusiasts.</p>
                <p>Every dish tells a story, every ingredient is carefully selected, and every meal is crafted with love and attention to detail.</p>
            </div>
            <div class="story-image-placeholder">
                <p>Restaurant Interior Image</p>
            </div>
        </section>
        
        <section class="chef-section">
            <h2>Meet Our Chef</h2>
            <div class="chef-profile">
                <div class="chef-image-placeholder">
                    <p>Chef Portrait</p>
                </div>
                <div class="chef-info">
                    <h3>Chef Marco Rossi</h3>
                    <p>With over 15 years of experience in fine dining, Chef Marco brings passion and innovation to every dish. Trained in Italy and France, he combines traditional techniques with modern creativity.</p>
                </div>
            </div>
        </section>
        
        <section class="contact-section">
            <h2>Visit Us</h2>
            <div class="contact-info">
                <div class="contact-item">
                    <h3>Location</h3>
                    <p>123 Culinary Street<br>Downtown District<br>City, State 12345</p>
                </div>
                <div class="contact-item">
                    <h3>Hours</h3>
                    <p>Tuesday - Thursday: 5:00 PM - 10:00 PM<br>Friday - Saturday: 5:00 PM - 11:00 PM<br>Sunday: 4:00 PM - 9:00 PM</p>
                </div>
                <div class="contact-item">
                    <h3>Contact</h3>
                    <p>Phone: (555) 123-4567<br>Email: info@bellavista.com</p>
                </div>
            </div>
        </section>
    `;
    
    return aboutDiv;
}

export default createAboutContent;
