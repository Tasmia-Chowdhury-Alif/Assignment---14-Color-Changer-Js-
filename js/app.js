const btn = document.querySelector('#colorBtn');
const colorNameEl = document.querySelector('#colorName');
const colorCodeEl = document.querySelector('#colorCode');
const copiedMsg = document.querySelector('#copiedMsg');

// Gradient list with names
const gradientList = [
    { name: "Lavender Dream", gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)", code: "#a18cd1 → #fbc2eb" },
    { name: "Sunset Bliss", gradient: "linear-gradient(135deg, #ff9a9e, #fad0c4)", code: "#ff9a9e → #fad0c4" },
    { name: "Peach Whisper", gradient: "linear-gradient(135deg, #fad0c4, #ffd1ff)", code: "#fad0c4 → #ffd1ff" },
    { name: "Mint Breeze", gradient: "linear-gradient(135deg, #84fab0, #8fd3f4)", code: "#84fab0 → #8fd3f4" },
    { name: "Apricot Glow", gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)", code: "#ffecd2 → #fcb69f" },
    { name: "Sky Serenity", gradient: "linear-gradient(135deg, #a1c4fd, #c2e9fb)", code: "#a1c4fd → #c2e9fb" },
    { name: "Rose Quartz", gradient: "linear-gradient(135deg, #d299c2, #fef9d7)", code: "#d299c2 → #fef9d7" },
    { name: "Ocean Pulse", gradient: "linear-gradient(135deg, #89f7fe, #66a6ff)", code: "#89f7fe → #66a6ff" },
    { name: "Cotton Candy", gradient: "linear-gradient(135deg, #ff9a9e, #fecfef)", code: "#ff9a9e → #fecfef" },
    { name: "Blue Horizon", gradient: "linear-gradient(135deg, #c2e9fb, #a1c4fd)", code: "#c2e9fb → #a1c4fd" },
    { name: "Galaxy Sky", gradient: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460, #9c45e9ff)", 
        code: "#1a1a2e → #9c45e9ff" },
    { name: "Neon Cyberpunk", gradient: "linear-gradient(135deg, #00f5ff, #fbc2eb)", code: "#00f5ff → #fbc2eb" },
];

let currentGradient = gradientList[0];


function changeColor() {

    document.body.style.background = currentGradient.gradient;
    document.body.style.backgroundAttachment = 'fixed';

    colorNameEl.textContent = currentGradient.name;
    colorCodeEl.textContent = currentGradient.code;

    // Ripple effect
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 600);

    // Math.random() Returns a random decimal number between 0 (inclusive) and 1 (exclusive).
    const randomIndex = Math.floor(Math.random() * gradientList.length);
    currentGradient = gradientList[randomIndex];
}

// Initialize
window.onload = () => {
    changeColor(); // Set initial
    initParticles(); // Start particles from PARTICLES.JS
};

// Button click
btn.addEventListener('click', changeColor);




// Copy to clipboard
colorCodeEl.addEventListener('click', () => {
    navigator.clipboard.writeText(currentGradient.gradient);
    copiedMsg.style.opacity = '1';
    setTimeout(() => copiedMsg.style.opacity = '0', 1500);
});

// ===  PARTICLES.JS CONFIG – BOLDER & VISIBLE  ===
function initParticles() {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 30, "density": { "enable": true, "value_area": 600 } },

            "color": { "value": "#ffffff" },

            "size": { "value": 4, "random": true, "anim": { "enable": true, "speed": 3, "size_min": 2, "sync": false } },

            "opacity": { "value": 0.9, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.4, "sync": false } },

            "line_linked": {
                "enable": true,
                "distance": 90,
                "color": "#ffffff",
                "opacity": 0.3, 
                "width": 3 
            },

            "move": {
                "enable": true,
                "speed": 1, 
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "bounce",
                "bounce": false,
                "attract": { "enable": false }
            }
        },

        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "repulse" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": {
                "repulse": { "distance": 110, "duration": 0.5 },
                "push": { "particles_nb": 6 } 
            }
        },

        "retina_detect": true
    });
}