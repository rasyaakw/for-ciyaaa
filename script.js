document.addEventListener("DOMContentLoaded", () => {

  const container = document.querySelector(".flower-container");

  function createFlower() {
    const flower = document.createElement("div");
    flower.className = "flower";

    const size = Math.random() * 20 + 20;
    flower.style.width = size + "px";
    flower.style.height = size + "px";
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = Math.random() * 5 + 5 + "s";

    const existingFlowers = container.querySelectorAll('.flower');
    if (existingFlowers.length > 10) {
      existingFlowers.forEach(f => f.remove());
    }

    container.appendChild(flower);
    setTimeout(() => flower.remove(), 10000);
  }

  let flowerInterval = setInterval(createFlower, 400);

  function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }

  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.animationDuration = Math.random() * 2 + 1 + "s";

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3000);
  }

  function createEmoji() {
    const emoji = document.createElement("div");
    emoji.className = "emoji-float";

    const emojis = ["💖", "✨", "🌸", "💕", "🌟", "💗", "🌺", "💓", "⭐", "🌷", "🦋", "🌈"];
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration = Math.random() * 4 + 4 + "s";

    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 8000);
  }

  function createParticle(x, y) {
    const particle = document.createElement("div");
    particle.className = "cute-particle";

    const colors = ["#ff7eb9", "#ff65a3", "#ffd6e8", "#ffb3c6", "#ff5ca8", "#ffe6f7"];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.width = Math.random() * 8 + 4 + "px";
    particle.style.height = particle.style.width;

    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 100 + 50;
    let vx = Math.cos(angle) * velocity;
    let vy = Math.sin(angle) * velocity;

    let posX = x;
    let posY = y;
    let opacity = 1;

    const animate = () => {
      posX += vx * 0.01;
      posY += vy * 0.01;
      vy += 9.8;
      opacity -= 0.02;

      particle.style.left = posX + "px";
      particle.style.top = posY + "px";
      particle.style.opacity = opacity;

      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        particle.remove();
      }
    };

    requestAnimationFrame(animate);
  }

const envelopeWrapper = document.getElementById("envelope");
const envelope = envelopeWrapper.querySelector(".envelope");
const card = document.getElementById("card");
const music = document.getElementById("bgMusic");
const textEl = document.getElementById("text");

let opened = false;

envelopeWrapper.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  envelope.classList.add("open-seal");

  music.volume = 0.6;
  music.currentTime = 0;
  music.play().catch(() => {});

  setTimeout(() => {
    envelope.classList.add("open");
  }, 600);

  setTimeout(() => {
    envelopeWrapper.style.transition = 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
    envelopeWrapper.style.transform = 'scale(0.3) rotateY(180deg)';
    envelopeWrapper.style.opacity = '0';

    setTimeout(() => {
      envelopeWrapper.style.display = "none";
      card.classList.remove("hidden");
      card.style.animation = 'cardEntrance 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';

      setTimeout(() => {
        typeText();
      }, 600);
    }, 800);
  }, 1500);
});

envelopeWrapper.addEventListener("touchstart", (e) => {
  e.preventDefault();
  envelopeWrapper.click();
}, { passive: false });




  const message =
    " haloo ciyaa, emm jadi ini yang rasya maksud ytta tuh alias surprise letter hehehe 💌✨ \n \n to be honest, ciyaa tu spesial banget buat rasya, makanya rasya banyak ini itu. setiap hari rasya mikirin ciya terus, baik senyum , canda dan tawa, semuanya bikin hari rasya lebih indah. \n \n bukan alay ini, cius asli demi dah, fall in love rasya ni. \n \n emm so, do you wanna be my girlfriend 🙄💗 ";

  let textIndex = 0;

  function typeText() {
    if (textIndex < message.length) {
      textEl.innerHTML += message.charAt(textIndex);
      textIndex++;
      setTimeout(typeText, 35);

      if (Math.random() < 0.3) {
        const sparkle = document.createElement("div");
        sparkle.textContent = "✨";
        sparkle.style.position = "absolute";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.fontSize = "12px";
        sparkle.style.animation = "fadeOut 1s ease-out forwards";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "100";
        textEl.parentNode.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
      }

      if (Math.random() < 0.15 && textIndex > 20) {
        const romanticWords = ["💕", "I love you", "🙄", "my love", "💖",  "my wife", "my girl", "my bini", "my kisah", "💗", "💓",];
        const word = document.createElement("div");
        word.textContent = romanticWords[Math.floor(Math.random() * romanticWords.length)];
        word.style.position = "absolute";
        word.style.left = Math.random() * 80 + 10 + "%";
        word.style.top = Math.random() * 60 + 20 + "%";
        word.style.fontSize = "14px";
        word.style.fontFamily = "'Dancing Script', cursive";
        word.style.color = "#ff5ca8";
        word.style.fontWeight = "bold";
        word.style.textShadow = "0 2px 4px rgba(255, 92, 168, 0.3)";
        word.style.animation = "floatWord 3s ease-out forwards";
        word.style.pointerEvents = "none";
        word.style.zIndex = "50";
        textEl.parentNode.appendChild(word);
        setTimeout(() => word.remove(), 3000);
      }
    } else {
      setTimeout(() => {
        const photoImg = document.querySelector('.photo-frame img');
        photoImg.classList.add('show');

        card.style.transition = 'transform 0.5s ease';
        card.style.transform = 'scale(1.02)';

        setTimeout(() => {
          card.style.transform = 'scale(1)';
        }, 500);

        for (let i = 0; i < 8; i++) {
          setTimeout(() => {
            const sparkle = document.createElement("div");
            sparkle.textContent = "✨";
            sparkle.style.position = "absolute";
            sparkle.style.fontSize = "16px";
            sparkle.style.animation = "fadeOut 2s ease-out forwards";
            sparkle.style.pointerEvents = "none";
            sparkle.style.zIndex = "100";

            const rect = photoImg.getBoundingClientRect();
            sparkle.style.left = (rect.left + Math.random() * rect.width) + "px";
            sparkle.style.top = (rect.top + Math.random() * rect.height) + "px";

            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 2000);
          }, i * 200);
        }

        setTimeout(() => {
          const gifs = document.querySelectorAll('.gif');

          gifs.forEach((gif, index) => {
            setTimeout(() => {
              gif.classList.add('show');
            }, index * 500);
          });

          setTimeout(() => {
            const buttons = document.querySelector('.buttons');
            buttons.classList.add('show');
          }, gifs.length * 500 + 300);
        }, 1000);
      }, 500);
    }
  }

  const noBtn = document.getElementById("no");
  let isRunning = false;

  function moveNoButton() {
    if (isRunning) return;
    isRunning = true;

    const moveInterval = setInterval(() => {
      const x = Math.random() * (window.innerWidth - 120);
      const y = Math.random() * (window.innerHeight - 80);

      noBtn.style.position = "fixed";
      noBtn.style.left = x + "px";
      noBtn.style.top = y + "px";
      noBtn.style.zIndex = "1000";
      noBtn.style.transition = "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
      noBtn.style.animation = "wiggle 0.5s ease";

      const emoji = document.createElement("div");
      emoji.textContent = "😏";
      emoji.style.position = "fixed";
      emoji.style.left = x + 60 + "px";
      emoji.style.top = y + 10 + "px";
      emoji.style.fontSize = "20px";
      emoji.style.zIndex = "999";
      emoji.style.pointerEvents = "none";
      emoji.style.animation = "floatWord 2s ease-out forwards";
      document.body.appendChild(emoji);
      setTimeout(() => emoji.remove(), 2000);
    }, 800);

    setTimeout(() => {
      clearInterval(moveInterval);
      isRunning = false;
      noBtn.style.position = "relative";
      noBtn.style.left = "auto";
      noBtn.style.top = "auto";
      noBtn.style.transition = "all 0.5s ease";
    }, 5000);
  }

  noBtn.addEventListener("mouseover", moveNoButton);

  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });

  noBtn.addEventListener("click", () => {
    showTeasingText();
  });

  function showTeasingText() {
    const teasingTexts = [
      "eits eitss 🫣",
      "yakin mau tolak? 😏",
      "jangan tolak dong 💕"
    ];
    const randomText = teasingTexts[Math.floor(Math.random() * teasingTexts.length)];

    const teaseText = document.createElement("div");
    teaseText.textContent = randomText;
    teaseText.style.position = "fixed";
    teaseText.style.top = "30%";
    teaseText.style.left = "50%";
    teaseText.style.transform = "translate(-50%, -50%)";
    teaseText.style.fontSize = "24px";
    teaseText.style.fontFamily = "'Dancing Script', cursive";
    teaseText.style.color = "#ff6b9d";
    teaseText.style.fontWeight = "bold";
    teaseText.style.textShadow = "0 0 15px rgba(255, 107, 157, 0.6)";
    teaseText.style.zIndex = "1000";
    teaseText.style.animation = "teaseTextBounce 1.5s ease-out forwards";
    document.body.appendChild(teaseText);

    setTimeout(() => teaseText.remove(), 2000);
  }

  const yesBtn = document.getElementById("yes");

  yesBtn.addEventListener("click", () => {
    const loveText = document.createElement("div");
    loveText.textContent = "i love you sekebon 💖✨";
    loveText.style.position = "fixed";
    loveText.style.top = "50%";
    loveText.style.left = "50%";
    loveText.style.transform = "translate(-50%, -50%)";
    loveText.style.fontSize = "28px";
    loveText.style.fontFamily = "'Dancing Script', cursive";
    loveText.style.color = "#ff5ca8";
    loveText.style.fontWeight = "bold";
    loveText.style.textShadow = "0 0 20px rgba(255, 92, 168, 0.8)";
    loveText.style.zIndex = "1000";
    loveText.style.animation = "loveTextFloat 2s ease-out forwards";
    document.body.appendChild(loveText);

    setTimeout(() => loveText.remove(), 3000);

    setTimeout(() => {
      for (let i = 0; i < 15; i++) {
        setTimeout(() => {
          const heart = document.createElement("div");
          heart.textContent = "💖";
          heart.style.position = "fixed";
          heart.style.fontSize = "24px";
          heart.style.left = "50%";
          heart.style.top = "50%";
          heart.style.transform = "translate(-50%, -50%)";
          heart.style.animation = `heartExplosion${i % 3} 2s ease-out forwards`;
          heart.style.zIndex = "999";
          document.body.appendChild(heart);
          setTimeout(() => heart.remove(), 2000);
        }, i * 100);
      }
    }, 500);

    confettiBoom();

    clearInterval(flowerInterval);
    flowerInterval = setInterval(createFlower, 150);

    heartInterval = setInterval(createHeart, 300);
    sparkleInterval = setInterval(createSparkle, 200);
    emojiInterval = setInterval(createEmoji, 600);

    card.innerHTML = `
      <h2 style="font-family: 'Dancing Script', cursive; font-size: 28px; color: #ff5ca8; margin-bottom: 18px; text-shadow: 0 2px 4px rgba(255, 92, 168, 0.3);">hehehe maaf ya kalau kurang bagus 🥺💗✨</h2>
      <p style="font-family: 'Quicksand', sans-serif; font-style: normal; font-size: 17px; line-height: 1.7; color: #555; font-weight: 500;">
        ciyaa kasih kesan-kesannyaa okeii, perasaaan ciyaa hari ini gimana setelah dapet surpises dari rasyaa <br>
        kalau kamu ngerasa bahagia, ya jujur rasya lebih bahagia, apalagi bisa sampai saat ini 🙄💗.<br>
        so stop it call me buaya, call me rasya raja iblis 😈🌸<br>
        <span style="font-size: 20px; font-family: 'Dancing Script', cursive; font-weight: 700;">i love you so much! 💖✨🌟</span>
      </p>
    `;
  });

  function confettiBoom() {
    const colors = ["#ff7eb9", "#ff65a3", "#ffd6e8", "#ffb3c6", "#ff5ca8", "#ff85c2", "#ffb3d9", "#ffe6f7", "#ffd700", "#ffed4e", "#87ceeb", "#98fb98"];
    const shapes = ["square", "circle", "triangle"];

    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";

      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = Math.random() * 3 + 2 + "s";

      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      if (shape === "circle") {
        confetti.style.borderRadius = "50%";
      } else if (shape === "triangle") {
        confetti.style.width = "0";
        confetti.style.height = "0";
        confetti.style.borderLeft = "5px solid transparent";
        confetti.style.borderRight = "5px solid transparent";
        confetti.style.borderBottom = `10px solid ${confetti.style.background}`;
        confetti.style.background = "transparent";
      }

      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }
  }

});
