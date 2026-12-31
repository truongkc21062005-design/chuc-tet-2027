// =========================================
// 1. TÙY CHỈNH LỜI CHÚC & QUÀ LÌ XÌ Ở ĐÂY
// =========================================
const loveLetter = `Năm 2026 sắp khép lại, cảm ơn chị đã luôn ở bên, đồng hành và mang lại thật nhiều niềm vui cho em.\n\nBước sang năm mới 2027, em chúc chị luôn xinh đẹp, rạng rỡ, mạnh khỏe và đạt được mọi điều mình mong muốn.\n\nDù bận rộn thế nào, năm mới này vẫn phải thương em nhiều hơn nhé! Chúc mừng năm mới, yêu chị thật nhiều ❤️`;

const lixiRewards = [
    "🎉 Chúc mừng chị nhận được: 1 người siêu đáng iu + 1 cái ôm thật chặt!",
    "💸 Chúc mừng chị nhận được: 1 phong bao lì xì tiền mặt (nhớ nhắn số tài khoản cho em nhé!)",
    "🍜 Chúc mừng chị nhận được: 1 buổi hẹn hò đi ăn món chị thích nhất tuần này!",
    "✈️ Chúc mừng chị nhận được: 1 chuyến đi chơi đầu năm cùng em!"
];

// Mốc đếm ngược: 00:00:00 ngày 01/01/2027 (giờ Việt Nam GMT+7)
const targetDate = new Date("2027-01-01T00:00:00+07:00").getTime();

// =========================================
// 2. XỬ LÝ MỞ PHONG THƯ & BẬT NHẠC
// =========================================
const openBtn = document.getElementById("openBtn");
const introScreen = document.getElementById("introScreen");
const mainScreen = document.getElementById("mainScreen");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

openBtn.addEventListener("click", () => {
    openBtn.classList.add("opened");

    // Bật nhạc nền (trình duyệt cho phép vì người dùng vừa bấm)
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.textContent = "🔊";
    }).catch(() => {
        isPlaying = false;
        musicToggle.textContent = "🔇";
    });
    musicToggle.classList.remove("hidden");

    // Bắn pháo hoa chào mừng
    launchFireworksBurst(4);

    // Chuyển sang màn hình chính sau 1 giây
    setTimeout(() => {
        introScreen.classList.add("hidden");
        mainScreen.classList.remove("hidden");
        startTypewriter();
    }, 1000);
});

musicToggle.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.textContent = "🔇";
        isPlaying = false;
    } else {
        bgMusic.play();
        musicToggle.textContent = "🔊";
        isPlaying = true;
    }
});

// =========================================
// 3. HIỆU ỨNG CHẠY CHỮ (TYPEWRITER)
// =========================================
let charIndex = 0;
function startTypewriter() {
    const el = document.getElementById("typewriterText");
    el.textContent = "";
    const timer = setInterval(() => {
        if (charIndex < loveLetter.length) {
            el.textContent += loveLetter.charAt(charIndex);
            charIndex++;
        } else {
            clearInterval(timer);
        }
    }, 35);
}

// =========================================
// 4. ĐỒNG HỒ ĐẾM NGƯỢC 01/01/2027
// =========================================
let celebrated = false;
const countdownEl = document.getElementById("countdown");
const countdownTextEl = document.getElementById("countdownText");

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        countdownTextEl.textContent = "Thời khắc năm mới đã đến!";
        countdownEl.textContent = "🎉 Chúc Mừng Năm Mới 2027! 🎉";
        if (!celebrated) {
            celebrated = true;
            launchFireworksBurst(6);
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    const fmt = (n) => String(n).padStart(2, "0");

    countdownEl.textContent = `${fmt(days)} ngày : ${fmt(hours)} giờ : ${fmt(minutes)} phút : ${fmt(seconds)} giây`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =========================================
// 5. MINI-GAME BỐC LÌ XÌ
// =========================================
const lixiItems = document.querySelectorAll(".lixi-item");
const lixiResult = document.getElementById("lixiResult");
let hasPicked = false;

lixiItems.forEach((item) => {
    item.addEventListener("click", () => {
        if (hasPicked) return;
        hasPicked = true;

        lixiItems.forEach((el) => el.classList.add("disabled"));
        item.classList.remove("disabled");
        item.classList.add("selected");

        // Chọn ngẫu nhiên 1 phần thưởng
        const reward = lixiRewards[Math.floor(Math.random() * lixiRewards.length)];
        lixiResult.textContent = reward;
        lixiResult.classList.remove("hidden");

        launchFireworksBurst(5);
    });
});

// =========================================
// 6. HIỆU ỨNG HOA RƠI & PHÁO HOA (CANVAS)
// =========================================
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Cánh hoa mai / hoa đào
const petals = Array.from({ length: 28 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 5 + Math.random() * 6,
    speedY: 0.7 + Math.random() * 1.4,
    speedX: -0.5 + Math.random() * 1,
    angle: Math.random() * Math.PI * 2,
    spin: -0.03 + Math.random() * 0.06,
    color: Math.random() > 0.5 ? "#ffb7c5" : "#ffd966"
}));

// Hạt pháo hoa
const particles = [];
const fwColors = ["#ffd700", "#ff4d4d", "#ff99cc", "#ffffff", "#00ffcc", "#ffae00"];

function createFirework(x, y) {
    const count = 42;
    const color = fwColors[Math.floor(Math.random() * fwColors.length)];
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1.8 + Math.random() * 3.8;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.014 + Math.random() * 0.016,
            color,
            size: 2.5 + Math.random() * 2
        });
    }
}

function launchFireworksBurst(times = 3) {
    for (let i = 0; i < times; i++) {
        setTimeout(() => {
            const x = canvas.width * (0.2 + Math.random() * 0.6);
            const y = canvas.height * (0.15 + Math.random() * 0.4);
            createFirework(x, y);
        }, i * 320);
    }
}

document.getElementById("fireworkBtn").addEventListener("click", () => {
    launchFireworksBurst(5);
});

// Chạm/bấm bất kỳ đâu trên màn hình chính cũng nổ pháo hoa nhỏ
window.addEventListener("pointerdown", (e) => {
    if (!mainScreen.classList.contains("hidden") && e.target.tagName !== "BUTTON") {
        createFirework(e.clientX, e.clientY);
    }
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ hoa rơi
    petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.4;
        p.angle += p.spin;

        if (p.y > canvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = canvas.width + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    // Vẽ pháo hoa
    for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.04; // trọng lực nhẹ
        pt.alpha -= pt.decay;

        if (pt.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    requestAnimationFrame(animate);
}
animate();