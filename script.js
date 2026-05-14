// Confetti animation
class Confetti {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        const colors = ['#d4af37', '#e8d7a8', '#8b7355', '#2c2c2c', '#f4e5c3'];
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: -10,
                size: Math.random() * 8 + 4,
                speedX: (Math.random() - 0.5) * 8,
                speedY: Math.random() * 5 + 5,
                opacity: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => p.opacity > 0);
        
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.opacity -= 0.02;
            particle.rotation += particle.rotationSpeed;
            particle.speedY += 0.1; // gravity
            
            this.ctx.save();
            this.ctx.translate(particle.x, particle.y);
            this.ctx.rotate(particle.rotation);
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fillStyle = particle.color;
            this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
            this.ctx.restore();
        });
        
        if (this.particles.length > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
    
    start() {
        this.createParticles();
        this.animate();
    }
}

// Initialize confetti
const canvas = document.getElementById('confetti');
const confetti = new Confetti(canvas);

// Celebrate button function
function celebrate() {
    confetti.start();
    
    // Add some bounce effect to the card
    const card = document.querySelector('.birthday-card');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = 'bounce 0.6s ease-out';
    }, 10);
}

// Add bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0% {
            transform: scale(1);
        }
        25% {
            transform: scale(1.05);
        }
        50% {
            transform: scale(1);
        }
        75% {
            transform: scale(1.03);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Add fun interactivity
const card = document.querySelector('.birthday-card');
card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-5px)';
    card.style.boxShadow = '0 30px 80px rgba(0, 0, 0, 0.12)';
});

card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.08)';
});

card.style.transition = 'all 0.3s ease';
