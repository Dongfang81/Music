// ========== 粒子系统 ==========
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        this.mouse = { x: 0, y: 0 };

        this.resize();
        this.init();

        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: this.getRandomColor()
            });
        }
    }

    getRandomColor() {
        const colors = [
            'rgba(168, 85, 247, ',  // purple
            'rgba(6, 182, 212, ',   // cyan
            'rgba(236, 72, 153, ',  // pink
            'rgba(16, 185, 129, '   // green
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // 粒子与鼠标交互
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.vx -= (dx / distance) * force * 0.2;
                particle.vy -= (dy / distance) * force * 0.2;
            }

            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            // 速度衰减
            particle.vx *= 0.99;
            particle.vy *= 0.99;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制粒子
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color + particle.opacity + ')';
            this.ctx.fill();

            // 绘制光晕
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.radius * 3
            );
            gradient.addColorStop(0, particle.color + (particle.opacity * 0.8) + ')');
            gradient.addColorStop(1, particle.color + '0)');
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // 绘制连线
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            });
        });
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// ========== 页面导航系统 ==========
class NavigationSystem {
    constructor() {
        this.tabs = document.querySelectorAll('.nav-tab');
        this.pages = document.querySelectorAll('.page');

        this.init();
    }

    init() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const pageId = tab.dataset.page;
                this.switchPage(pageId);
                this.setActiveTab(tab);
            });
        });
    }

    switchPage(pageId) {
        this.pages.forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(`page-${pageId}`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }

    setActiveTab(activeTab) {
        this.tabs.forEach(tab => tab.classList.remove('active'));
        activeTab.classList.add('active');
    }
}

// ========== 音乐球体交互 ==========
class MusicOrbInteraction {
    constructor() {
        this.orbs = document.querySelectorAll('.music-orb');
        this.init();
    }

    init() {
        this.orbs.forEach(orb => {
            orb.addEventListener('mouseenter', (e) => {
                this.createRipple(e);
            });

            const playBtn = orb.querySelector('.orb-play');
            if (playBtn) {
                playBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.playMusic(orb);
                });
            }
        });
    }

    createRipple(e) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            top: ${e.offsetY}px;
            left: ${e.offsetX}px;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: translate(-50%, -50%);
            animation: rippleExpand 0.6s ease-out;
            pointer-events: none;
        `;
        e.currentTarget.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    playMusic(orb) {
        console.log('Playing music from orb:', orb);
        // 这里可以添加实际的音频播放逻辑
        this.showPlayingAnimation(orb);
    }

    showPlayingAnimation(orb) {
        orb.style.animation = 'orbPulse 1s ease-in-out infinite';
        setTimeout(() => {
            orb.style.animation = '';
        }, 3000);
    }
}

// ========== 按钮涟漪效果 ==========
function initRippleButtons() {
    document.querySelectorAll('.ripple').forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: rippleExpand 0.6s ease-out;
                pointer-events: none;
            `;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ========== 代币动画 ==========
class TokenAnimation {
    constructor() {
        this.tokenDisplay = document.querySelector('.token-display');
        this.init();
    }

    init() {
        if (!this.tokenDisplay) return;

        // 每隔一段时间更新代币数量（模拟挖矿效果）
        setInterval(() => {
            this.updateTokenCount();
        }, 30000); // 30秒更新一次
    }

    updateTokenCount() {
        const currentCount = parseInt(this.tokenDisplay.textContent.match(/\d+/)[0]);
        const newCount = currentCount + Math.floor(Math.random() * 5) + 1;
        this.animateCount(currentCount, newCount);
    }

    animateCount(start, end) {
        const duration = 1000;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);

            if (this.tokenDisplay) {
                this.tokenDisplay.innerHTML = `
                    <div class="token-icon">💎</div>
                    <span>${current.toLocaleString()} 代币</span>
                `;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    }
}

// ========== 挑战赛倒计时 ==========
class ChallengeCountdown {
    constructor() {
        this.init();
    }

    init() {
        // 模拟倒计时
        const countdowns = document.querySelectorAll('.challenge-card');
        countdowns.forEach(card => {
            this.startCountdown(card);
        });
    }

    startCountdown(card) {
        // 这里可以添加实际的倒计时逻辑
        console.log('Challenge countdown started for:', card);
    }
}

// ========== 初始化所有系统 ==========
document.addEventListener('DOMContentLoaded', () => {
    // 初始化粒子系统
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const particleSystem = new ParticleSystem(canvas);
        particleSystem.animate();
    }

    // 初始化导航系统
    new NavigationSystem();

    // 初始化音乐球体交互
    new MusicOrbInteraction();

    // 初始化涟漪按钮
    initRippleButtons();

    // 初始化代币动画
    new TokenAnimation();

    // 初始化挑战赛倒计时
    new ChallengeCountdown();

    // 添加必要的CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleExpand {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    console.log('🎵 AI Music Universe initialized!');
});
