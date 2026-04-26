function nextPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("page" + page).classList.add("active");

    if (page === 3) {
        startStory();
        createBalloons();
    }
}

// 🎂 Countdown (mobile safe)
const birthday = new Date(2026, 4, 4, 0, 0, 0).getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = birthday - now;

    if (diff <= 0) {
        celebrate();
        return;
    }

    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById("countdown").innerText =
        d+"d "+h+"h "+m+"m "+s+"s 💖";
}, 1000);

// 🦖 Story
const story = [
    "One cute dinosaur 🦖...",
    "who makes everything better...",
    "met a funny elephant 🐘...",
    "and I started liking you 💖"
];

let i = 0;
function startStory() {
    function show() {
        if (i < story.length) {
            document.getElementById("story").innerText = story[i];
            i++;
            setTimeout(show, 2000);
        }
    }
    show();
}

// 💖 Hearts
const hearts = document.getElementById("hearts");
for (let i = 0; i < 40; i++) {
    let h = document.createElement("span");
    h.innerText = "💖";
    h.style.left = Math.random() * 100 + "%";
    h.style.animationDuration = (5 + Math.random()*5) + "s";
    hearts.appendChild(h);
}

// 🎈 Balloons
function createBalloons() {
    const balloons = document.getElementById("balloons");

    for (let i = 0; i < 40; i++) {
        let b = document.createElement("span");
        b.innerText = "🎈";
        b.style.left = Math.random() * 100 + "%";
        b.style.animationDuration = (3 + Math.random()*4) + "s";
        balloons.appendChild(b);
    }
}

// 🎉 Celebration
function celebrate() {
    document.getElementById("finalText").innerText =
        "🎉 HAPPY BIRTHDAY 💖";

    const confetti = document.getElementById("confetti");

    for (let i = 0; i < 80; i++) {
        let c = document.createElement("span");
        c.style.left = Math.random() * 100 + "%";
        c.style.background = ["red","yellow","blue","pink"][Math.floor(Math.random()*4)];
        c.style.animationDuration = (2 + Math.random()*3) + "s";
        confetti.appendChild(c);
    }

    createBalloons();
}