// your code goes here
// Particle System
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.particles = [];
        this.init();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        for (let i = 0; i < 150; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                color: `hsl(${Math.random() * 360}, 70%, 60%)`,
                alpha: Math.random() * 0.5 + 0.2,
                life: Math.random() * 100 + 50
            });
        }
    }

    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.5;

            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            this.ctx.save();
            this.ctx.globalAlpha = p.alpha * (p.life / 100);
            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });

        // Connect nearby particles
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 100) {
                    this.ctx.strokeStyle = `rgba(0, 255, 255, ${1 - dist / 100})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.shadowBlur = 0;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }

        requestAnimationFrame(() => this.update());
    }
}

// Counter Animation
class Counter {
    constructor() {
        document.querySelectorAll('.stat-number').forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const updateCounter = () => {
                const start = 0;
                const increment = target / 100;
                let current = parseFloat(counter.innerText);
                
                if (current < target) {
                    counter.innerText = Math.ceil(current + increment);
                    setTimeout(updateCounter, 30);
                } else {
                    counter.innerText = target;
                }
            };
            setTimeout(updateCounter, 2000);
        });
    }
}

// Button Effects
class ButtonEffects {
    constructor() {
        document.querySelectorAll('.cta-button').forEach(button => {
            button.addEventListener('mouseenter', this.mouseEnter);
            button.addEventListener('mouseleave', this.mouseLeave);
            button.addEventListener('click', this.clickEffect);
        });
    }

    mouseEnter(e) {
        e.target.style.transform = 'translateY(-10px) scale(1.05)';
    }

    mouseLeave(e) {
        e.target.style.transform = 'translateY(0) scale(1)';
    }

    clickEffect(e) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = 'translateY(-10px) scale(1.05)';
        }, 100);
        
        // Create explosion effect
        this.createExplosion(e.clientX, e.clientY);
    }

    createExplosion(x, y) {
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 8px;