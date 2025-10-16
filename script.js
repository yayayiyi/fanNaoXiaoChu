// 烦恼消除器主逻辑
class WorryEliminator {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.fireworks = new FireworksSystem();
    }

    init() {
        this.paperWrapper = document.getElementById('paperWrapper');
        this.worryInput = document.getElementById('worryInput');
        this.throwButton = document.getElementById('throwButton');
        this.trashBin = document.getElementById('trashBin');
        this.paperBall = document.getElementById('paperBall');
        this.endingMessage = document.getElementById('endingMessage');
        this.restartButton = document.getElementById('restartButton');
        this.canvas = document.getElementById('fireworksCanvas');
        
        // 确保输入框可以正常聚焦
        this.ensureInputFocusable();
        
        // 设置画布尺寸
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    ensureInputFocusable() {
        // 强制设置输入框的样式
        this.worryInput.style.position = 'relative';
        this.worryInput.style.zIndex = '1000';
        this.worryInput.style.pointerEvents = 'auto';
        this.worryInput.style.cursor = 'text';
        
        // 确保输入框可以聚焦
        this.worryInput.focus();
        
        // 添加点击事件确保可以聚焦
        this.worryInput.addEventListener('click', (e) => {
            e.stopPropagation();
            this.worryInput.focus();
        });
        
        // 添加容器点击事件
        this.paperWrapper.addEventListener('click', (e) => {
            if (e.target === this.paperWrapper) {
                this.worryInput.focus();
            }
        });
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEventListeners() {
        // 为所有事件监听器添加元素存在性检查
        if (this.throwButton) {
            this.throwButton.addEventListener('click', () => this.startAnimation());
        }
        
        if (this.restartButton) {
            this.restartButton.addEventListener('click', () => this.restart());
        }
        
        // 添加测试按钮
        const testButton = document.getElementById('testButton');
        if (testButton) {
            testButton.addEventListener('click', () => this.testAnimation());
        }
        
        // 输入框焦点效果
        if (this.worryInput && this.paperWrapper) {
            this.worryInput.addEventListener('focus', () => {
                this.paperWrapper.style.transform = 'translateY(-5px)';
            });
            
            this.worryInput.addEventListener('blur', () => {
                this.paperWrapper.style.transform = 'translateY(0)';
            });
        }
    }

    async startAnimation() {
        console.log('动画开始！');
        const text = this.worryInput.value.trim();
        console.log('输入文本:', text);
        
        if (!text) {
            console.log('文本为空，显示警告');
            this.showMessage('请先写下你的烦恼', 'warning');
            return;
        }

        console.log('禁用按钮');
        // 禁用按钮
        this.throwButton.disabled = true;
        this.throwButton.style.opacity = '0.6';

        try {
            // 第一阶段：纸张收缩
            await this.shrinkPaper();
            
            // 第二阶段：纸团飞行
            await this.flyPaperBall();
            
            // 第三阶段：垃圾桶震动
            await this.shakeTrashBin();
            
            // 第四阶段：垃圾桶爆炸
            await this.explodeTrashBin();
            
            // 第五阶段：烟花绽放
            await this.showFireworks();
            
            // 第六阶段：显示结束消息
            await this.showEndingMessage();
            
        } catch (error) {
            console.error('动画执行出错:', error);
            this.restart();
        }
    }

    shrinkPaper() {
        return new Promise((resolve) => {
            console.log('开始纸张收缩动画');
            this.paperWrapper.classList.add('shrinking');
            
            // 添加纸张揉搓音效（模拟）
            this.playSound('crumple');
            
            setTimeout(() => {
                console.log('纸张收缩动画完成');
                this.paperWrapper.style.opacity = '0';
                resolve();
            }, 1500);
        });
    }

    flyPaperBall() {
        return new Promise((resolve) => {
            // 显示纸团
            this.paperBall.style.opacity = '1';
            this.paperBall.style.left = '50%';
            this.paperBall.style.top = '50%';
            this.paperBall.style.transform = 'translate(-50%, -50%)';
            
            // 开始飞行
            this.paperBall.classList.add('flying');
            
            // 添加飞行音效
            this.playSound('whoosh');
            
            setTimeout(() => {
                this.paperBall.style.opacity = '0';
                resolve();
            }, 1000);
        });
    }

    shakeTrashBin() {
        return new Promise((resolve) => {
            this.trashBin.classList.add('shaking');
            
            // 添加震动音效
            this.playSound('shake');
            
            // 震动强度逐渐减弱
            let intensity = 1;
            const shakeInterval = setInterval(() => {
                intensity *= 0.9;
                if (intensity < 0.1) {
                    clearInterval(shakeInterval);
                    this.trashBin.classList.remove('shaking');
                    resolve();
                }
            }, 100);
        });
    }

    explodeTrashBin() {
        return new Promise((resolve) => {
            this.trashBin.classList.add('exploding');
            
            // 添加爆炸音效
            this.playSound('explosion');
            
            setTimeout(() => {
                this.trashBin.style.opacity = '0';
                resolve();
            }, 500);
        });
    }

    showFireworks() {
        return new Promise((resolve) => {
            // 启动烟花系统
            this.fireworks.start();
            
            // 添加烟花音效
            this.playSound('fireworks');
            
            setTimeout(() => {
                this.fireworks.stop();
                resolve();
            }, 4000);
        });
    }

    showEndingMessage() {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.endingMessage.classList.add('show');
                resolve();
            }, 500);
        });
    }

    testAnimation() {
        console.log('测试动画开始');
        this.paperWrapper.classList.add('shrinking');
        
        setTimeout(() => {
            console.log('测试动画完成');
            this.paperWrapper.classList.remove('shrinking');
            this.paperWrapper.style.opacity = '1';
        }, 2000);
    }

    restart() {
        // 重置所有状态
        this.paperWrapper.classList.remove('shrinking');
        this.paperWrapper.style.opacity = '1';
        this.paperBall.classList.remove('flying');
        this.paperBall.style.opacity = '0';
        this.trashBin.classList.remove('shaking', 'exploding');
        this.trashBin.style.opacity = '1';
        this.endingMessage.classList.remove('show');
        
        // 清空输入
        this.worryInput.value = '';
        
        // 恢复按钮
        this.throwButton.disabled = false;
        this.throwButton.style.opacity = '1';
        
        // 停止烟花
        this.fireworks.stop();
    }

    showMessage(text, type = 'info') {
        // 简单的消息提示
        const message = document.createElement('div');
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'warning' ? '#FF6B6B' : '#4A90E2'};
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            z-index: 1000;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease-out;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideUp 0.3s ease-out forwards';
            setTimeout(() => {
                document.body.removeChild(message);
            }, 300);
        }, 2000);
    }

    playSound(type) {
        try {
            // 检查浏览器是否支持Web Audio API
            if (!window.AudioContext && !window.webkitAudioContext) {
                console.warn('Web Audio API not supported');
                return;
            }
            
            // 模拟音效（实际项目中可以加载真实音效文件）
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            switch (type) {
                case 'crumple':
                    this.generateCrumpleSound(audioContext);
                    break;
                case 'whoosh':
                    this.generateWhooshSound(audioContext);
                    break;
                case 'shake':
                    this.generateShakeSound(audioContext);
                    break;
                case 'explosion':
                    this.generateExplosionSound(audioContext);
                    break;
                case 'fireworks':
                    this.generateFireworksSound(audioContext);
                    break;
                default:
                    console.warn('Unknown sound type:', type);
            }
        } catch (e) {
            console.warn('无法播放音效:', e);
        }
    }

    generateCrumpleSound(audioContext) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.5);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    generateWhooshSound(audioContext) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 1);
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 1);
    }

    generateShakeSound(audioContext) {
        for (let i = 0; i < 10; i++) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(150 + Math.random() * 50, audioContext.currentTime + i * 0.1);
            
            gainNode.gain.setValueAtTime(0.02, audioContext.currentTime + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + i * 0.1 + 0.1);
            
            oscillator.start(audioContext.currentTime + i * 0.1);
            oscillator.stop(audioContext.currentTime + i * 0.1 + 0.1);
        }
    }

    generateExplosionSound(audioContext) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
    }

    generateFireworksSound(audioContext) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(400 + Math.random() * 200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.5);
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.5);
            }, i * 800);
        }
    }
}

// 烟花系统
class FireworksSystem {
    constructor() {
        this.canvas = document.getElementById('fireworksCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.fireworks = [];
        this.animationId = null;
        this.isRunning = false;
    }

    start() {
        this.isRunning = true;
        this.createInitialFireworks();
        this.animate();
    }

    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.particles = [];
        this.fireworks = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    createInitialFireworks() {
        // 创建多个烟花
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createFirework();
            }, i * 800);
        }
    }

    createFirework() {
        const x = Math.random() * this.canvas.width;
        const y = this.canvas.height * 0.3 + Math.random() * (this.canvas.height * 0.4);
        const color = this.getRandomColor();
        
        const firework = {
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            life: 1,
            decay: 0.02,
            color: color,
            particles: []
        };

        // 创建粒子
        for (let i = 0; i < 50; i++) {
            const angle = (Math.PI * 2 * i) / 50;
            const speed = 2 + Math.random() * 4;
            
            firework.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                decay: 0.01 + Math.random() * 0.02,
                color: color,
                size: 2 + Math.random() * 3
            });
        }

        this.fireworks.push(firework);
    }

    getRandomColor() {
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
            '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        if (!this.isRunning) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 更新和绘制烟花
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
            const firework = this.fireworks[i];
            
            // 更新粒子
            for (let j = firework.particles.length - 1; j >= 0; j--) {
                const particle = firework.particles[j];
                
                // 更新位置
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.1; // 重力
                
                // 更新生命值
                particle.life -= particle.decay;
                
                // 绘制粒子
                this.ctx.save();
                this.ctx.globalAlpha = particle.life;
                this.ctx.fillStyle = particle.color;
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.restore();
                
                // 移除死亡的粒子
                if (particle.life <= 0) {
                    firework.particles.splice(j, 1);
                }
            }
            
            // 移除空的烟花
            if (firework.particles.length === 0) {
                this.fireworks.splice(i, 1);
            }
        }

        // 随机创建新烟花
        if (Math.random() < 0.1 && this.fireworks.length < 3) {
            this.createFirework();
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// 添加CSS动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// 移除原来的DOMContentLoaded监听器，改为在HTML中直接初始化
// 确保在DOM加载完成后初始化应用
console.log('WorryEliminator loaded');