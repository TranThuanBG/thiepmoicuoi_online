function showMore() {
    const moreInfo = document.getElementById("more-info");
    moreInfo.style.display = moreInfo.style.display === "none" ? "block" : "none";
}

function toggleContact() {
    const contactInfo = document.getElementById("contact-info");
    contactInfo.style.display =
        contactInfo.style.display === "none" ? "block" : "none";
}

let lastX = 0;
let lastY = 0;
let lastTime = 0;

document.addEventListener("mousemove", function(e) {
    const now = Date.now();

    const moved =
        Math.abs(e.clientX - lastX) > 2 || Math.abs(e.clientY - lastY) > 2;
    if (moved && now - lastTime > 50) {
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
        const bubble = document.createElement("span");
        bubble.classList.add("bubble-light");
        const colors = ["#ff66cc", "#66ccff", "#ffff66", "#99ff99", "#ff9966"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        bubble.style.background = color;
        bubble.style.left = e.clientX + "px";
        bubble.style.top = e.clientY + "px";
        document.body.appendChild(bubble);

        setTimeout(() => {
            bubble.remove();
        }, 800);
    }
});

function createAutoBubble() {
    const bubble = document.createElement("span");
    bubble.classList.add("auto-bubble");
    bubble.style.left = Math.random() * window.innerWidth + "px";
    const size = Math.random() * 10 + 5;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    const colors = ["#ffffff44", "#ff99cc55", "#99ccff44", "#ffff9955"];
    bubble.style.background = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 4000);
}

setInterval(createAutoBubble, 100);

document.addEventListener("click", function(e) {
    const ripple = document.createElement("div");
    ripple.className = "click-ripple";
    ripple.style.left = e.clientX + "px";
    ripple.style.top = e.clientY + "px";
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});



document.addEventListener("DOMContentLoaded", function() {
    var btn12 = document.getElementById("BUTTON12");
    var popup2 = document.getElementById("POPUP2");

    if (btn12 && popup2) {
        popup2.style.display = "none";
        btn12.addEventListener("click", function() {
            popup2.style.display = "block";
        });
        popup2.addEventListener("click", function(e) {
            if (e.target === popup2) {
                popup2.style.display = "none";
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", function() {
    var closeBtn = document.getElementById("CLOSE_POPUP");
    var popup2 = document.getElementById("POPUP2");

    if (closeBtn && popup2) {
        closeBtn.addEventListener("click", function() {
            popup2.style.display = "none";
        });
    }
});

document.addEventListener("DOMContentLoaded", function() {
    var btn13 = document.getElementById("BUTTON13");
    var popupQR = document.getElementById("POPUP_QR");
    var closeQR = document.getElementById("CLOSE_QR");

    if (btn13 && popupQR && closeQR) {
        btn13.addEventListener("click", function() {
            popupQR.style.display = "flex";
        });
        closeQR.addEventListener("click", function() {
            popupQR.style.display = "none";
        });
        popupQR.addEventListener("click", function(e) {
            if (e.target === popupQR) {
                popupQR.style.display = "none";
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("#FORM3 form");

    if (!form) return;

    form.addEventListener("submit", async function(e) {
        e.preventDefault();
        const formData = {
            name: form.form_item10.value,
            relation: form.form_item11.value,
            message: form.form_item12.value,
            xacnhan: form.form_item13.value
        };
        const deviceInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            cookiesEnabled: navigator.cookieEnabled
        };
        const screenInfo = {
            width: window.screen.width,
            height: window.screen.height,
            colorDepth: window.screen.colorDepth
        };
        const pageInfo = {
            currentURL: window.location.href,
            referrer: document.referrer
        };
        let ipInfo = { ip: "Không xác định" };
        try {
            const res = await fetch("https://api.ipify.org?format=json");
            const data = await res.json();
            ipInfo.ip = data.ip;
        } catch (err) {
            console.warn("Không lấy được IP:", err);
        }
        const dataToSend = {
            ...formData,
            device: deviceInfo,
            screen: screenInfo,
            page: pageInfo,
            ip: ipInfo
        };
        fetch("https://script.google.com/macros/s/AKfycbzvMBD_BTYwBxns2MWjkWOAjwmy9yQ7slki8WoKoyTo0Um-CBMw3pZgfQqivxVBfAXfeA/exec", {
                method: "POST",
                body: JSON.stringify(dataToSend)
            })
            .then(res => res.text())
            .then(txt => {
                alert("Gửi thành công!");
                form.reset();
                const closeBtn = document.getElementById("CLOSE_POPUP");
                if (closeBtn) closeBtn.click();
            })
            .catch(err => alert("Lỗi gửi form: " + err));
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const text = document.getElementById("rainbowText");
    const style = document.createElement("style");
    style.innerHTML = `
    @keyframes rainbowMove {
      0% { background-position: 0% 50%; }
      100% { background-position: 100% 50%; }
    }

    #rainbowText {
      font-size: 40px;
      font-weight: bold;
      text-align: center;

      background: linear-gradient(
        90deg,
        red,
        orange,
        yellow,
        green,
        cyan,
        blue,
        violet,
        red
      );
      background-size: 200% 100%;   /* rất quan trọng */
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;

      animation: rainbowMove 1s linear infinite;
      white-space: nowrap;
      display: inline-block;
    }
  `;
    document.head.appendChild(style);
});


function randomColor() {
    const colors = [
        '#cc0000', '#e60000', '#ff1a1a',
        '#ff3333', '#ff4d4d', '#ff6666',
        '#ff1a75', '#e6005c'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function randomColor() {
    const colors = [
        '#cc0000', '#e60000', '#ff1a1a',
        '#ff3333', '#ff4d4d', '#ff6666',
        '#ff1a75', '#e6005c'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    const size = Math.random() * 8 + 6;
    heart.style.setProperty('--size', size + 'px');
    const duration = (Math.random() * 4 + 3).toFixed(1) + 's';
    heart.style.setProperty('--duration', duration);
    heart.style.setProperty('--opacity', Math.random() * 0.3 + 0.7);
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.background = randomColor();
    heart.style.boxShadow = `0 0 10px ${heart.style.background}, 0 0 20px ${heart.style.background}`;
    const rand = Math.random();
    if (rand < 0.2) {
        heart.style.animation = `fall ${duration} linear forwards, flicker 1.5s infinite alternate`;
    } else if (rand < 0.8) {
        heart.style.animation = `fallStraight ${duration} linear forwards, flicker 1.5s infinite alternate`;
    } else {
        heart.style.animation = `fallSwing ${duration} linear forwards, flicker 1.5s infinite alternate`;
    }

    document.body.appendChild(heart);
}

setInterval(() => {
    if (Math.random() < 0.1) {
        let count = Math.floor(Math.random() * 6) + 5;
        for (let i = 0; i < count; i++) createHeart();
    } else {
        createHeart();
    }
}, 300);