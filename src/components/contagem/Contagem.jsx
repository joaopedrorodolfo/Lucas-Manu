import "./contagem.css";
import { useEffect, useRef } from "react";

function Contagem() {

  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    // Configuração da Data do Casamento
const weddingDate = new Date("Dec 12, 2026 18:00:00").getTime();

// Função para atualizar a contagem regressiva
function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = sectionRef.current.querySelector("#days");
    daysEl.innerText = days.toString().padStart(2, '0');
    const hoursEl = sectionRef.current.querySelector("#hours");
    hoursEl.innerText = hours.toString().padStart(2, '0');
    const minutesEl = sectionRef.current.querySelector("#minutes");
    minutesEl.innerText = minutes.toString().padStart(2, '0');
    const secondsEl = sectionRef.current.querySelector("#seconds");
    secondsEl.innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdownInterval);
       const container = sectionRef.current.querySelector(".countdown-container");
       container.innerHTML = "<h2>Já Casamos!</h2>";
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// --- Efeito de Purpurina (Confetti) ---
const canvas = sectionRef.current.querySelector('#confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId;
let isAnimating = false;

function resizeCanvas() {
    canvas.width = sectionRef.current.offsetWidth;
    canvas.height = sectionRef.current.offsetHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 5 + 2;
        this.speedY = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.color = `hsl(${Math.random() * 40 + 35}, 70%, 60%)`; // Tons de dourado
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        if (this.y > canvas.height) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    animationId = requestAnimationFrame(animate);
}

function startConfetti() {
    if (isAnimating) return;
    isAnimating = true;
    initParticles();
    animate();
    
    // Parar após 5 segundos conforme solicitado
    setTimeout(() => {
        stopConfetti();
    }, 5000);
}

function stopConfetti() {
    cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    isAnimating = false;
}

// --- Intersection Observer para detectar quando a seção está visível ---
const section = sectionRef.current;
const observerOptions = {
    threshold: 0.7 // Ativa quando 70% da seção estiver visível
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            section.classList.add('active');
            startConfetti();
        }
    });
}, observerOptions);

observer.observe(section);

return () => {
  clearInterval(countdownInterval);
  window.removeEventListener('resize', resizeCanvas);
   observer.disconnect();
};

    
  }, []);

  return (
   <>
    {/* Espaçador para simular o resto do site e permitir o scroll */}
   

    <section id="countdown-section" className="countdown-section contagem" ref={sectionRef}>
        <canvas id="confetti-canvas"></canvas>
        <div className="container">
            <h2 className="section-title">O Grande Dia Está Chegando</h2>
            <div className="countdown-container">
                <div className="countdown-item">
                    <span id="days" className="number">00</span>
                    <span className="label">Dias</span>
                </div>
                
                <div className="countdown-item">
                    <span id="hours" className="number">00</span>
                    <span className="label">Horas</span>
                </div>
                <div className="countdown-item">
                    <span id="minutes" className="number">00</span>
                    <span className="label">Minutos</span>
                </div>
                <div className="countdown-item">
                    <span id="seconds" className="number">00</span>
                    <span className="label">Segundos</span>
                </div>
            </div>
            <p className="wedding-date">12 de Dezembro de 2026</p>
        </div>
    </section>


   </>
  );
}

export default Contagem;

