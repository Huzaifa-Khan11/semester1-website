/* JS FILE: script.js */
const searchInput = document.getElementById('searchInput');
const productGrid = document.getElementById('productGrid');
const cards = productGrid.getElementsByClassName('card');

searchInput.addEventListener('keyup', function() {
    const filter = searchInput.value.toLowerCase().trim();

    Array.from(cards).forEach(card => {
        const productName = card.getAttribute('data-name').toLowerCase();
        if(productName.includes(filter)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
});
// --- DYNAMIC ABOUT TEXT SCRIPT ---

const contentData = [
    {
        heading: "Redefining Fashion <br> For Everyone.",
        text: `
            <p>At <strong>Gracious Garments</strong>, we believe style is a way to say who you are without having to speak. 
            Started in 2024, our mission is to provide premium quality clothing that fits your lifestyle.</p>
            <p>We are committed to sustainable fashion, comfort, and providing an exceptional shopping experience for our customers across Pakistan.</p>
        `
    },
    {
        heading: "Premium Quality, <br> Unmatched Comfort.",
        text: `
            <p>We source the finest fabrics to ensure that every stitch speaks of durability and luxury. 
            From cotton blends to high-performance denim, our clothes are designed to last.</p>
            <p>Experience the perfect blend of modern trends and timeless comfort with our exclusive collection made just for you.</p>
        `
    },
    {
        heading: "Fashion Delivered <br> To Your Doorstep.",
        text: `
            <p>Why wait? With our lightning-fast delivery across Pakistan, your favorite outfits are just a click away. 
            We offer hassle-free returns and 24/7 customer support to ensure your satisfaction.</p>
            <p>Join the Gracious Garments family today and upgrade your wardrobe with the latest seasonal trends.</p>
        `
    }
];

let currentIndex = 0;
const headingEl = document.getElementById('about-heading');
const descEl = document.getElementById('about-desc');
const containerEl = document.getElementById('dynamic-content');

function changeAboutContent() {
    // 1. Next Index set karo
    currentIndex = (currentIndex + 1) % contentData.length;

    // 2. Animation class remove karo (taake dobara trigger ho sake)
    containerEl.classList.remove('fade-animate');

    // 3. Thora sa wait krke text change karo aur animation wapis lagao
    // (Ye is liye taake browser ko pata chale ke class remove hui thi)
    void containerEl.offsetWidth; // Trigger Reflow
    
    headingEl.innerHTML = contentData[currentIndex].heading;
    descEl.innerHTML = contentData[currentIndex].text;
    
    containerEl.classList.add('fade-animate');
}

// Har 4 Second (4000ms) baad change hoga
setInterval(changeAboutContent, 4000);
