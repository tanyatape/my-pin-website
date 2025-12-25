// 1. Anniversary Counter
function updateAnniversary() {
    const startDate = new Date(2024, 8, 24, 0, 0, 0).getTime(); 
    const now = new Date().getTime();
    const diff = now - startDate;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    if (document.getElementById("days")) {
        document.getElementById("days").innerText = d;
        document.getElementById("hours").innerText = h;
        document.getElementById("minutes").innerText = m;
        document.getElementById("seconds").innerText = s;
    }
}
setInterval(updateAnniversary, 1000);
updateAnniversary();

// 2. Modal Logic (Video/Image)
function showStory(date, title, desc, fileUrl) {
    const modal = document.getElementById("storyModal");
    const imgTag = document.getElementById("modalImg");
    const videoTag = document.getElementById("modalVideo");

    if (modal) {
        document.getElementById("modalDate").innerText = date;
        document.getElementById("modalTitle").innerText = title;
        document.getElementById("modalDesc").innerText = desc;

        const isVideo = fileUrl.toLowerCase().match(/\.(mp4|webm|mov)$/);
        if (isVideo) {
            imgTag.style.display = "none";
            videoTag.style.display = "block";
            videoTag.src = fileUrl;
            videoTag.play();
        } else {
            videoTag.style.display = "none";
            videoTag.pause();
            imgTag.style.display = "block";
            imgTag.src = fileUrl;
        }
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    const modal = document.getElementById("storyModal");
    const videoTag = document.getElementById("modalVideo");
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
        if (videoTag) { videoTag.pause(); videoTag.src = ""; }
    }
}

window.onclick = function(e) { if (e.target.classList.contains('modal')) closeModal(); }

// 3. Horizontal Drag
const slider = document.getElementById('scroll-container');
if (slider) {
    let isDown = false, startX, scrollLeft;
    slider.addEventListener('mousedown', (e) => {
        isDown = true; slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft; scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => { isDown = false; });
    slider.addEventListener('mouseup', () => { isDown = false; slider.style.cursor = 'grab'; });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
}

// 4. Snow & Click Sparkle
function createSnow() {
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
    document.body.appendChild(container);
    setInterval(() => {
        const s = document.createElement('div');
        const size = Math.random() * 5 + 2 + 'px';
        s.style.cssText = `position:absolute;top:-10px;left:${Math.random()*100}vw;width:${size};height:${size};background:white;border-radius:50%;opacity:${Math.random()};filter:blur(1px);`;
        const dur = (Math.random() * 3 + 4) * 1000;
        s.animate([{transform:'translateY(0)'},{transform:'translateY(105vh)'}], {duration:dur});
        container.appendChild(s); setTimeout(() => s.remove(), dur);
    }, 300);
}
createSnow();

window.addEventListener("click", (e) => {
    for (let i = 0; i < 12; i++) {
        const sp = document.createElement("div");
        const size = Math.random() * 10 + 5;
        sp.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;background:#ff4d6d;z-index:10000;clip-path:polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);pointer-events:none;`;
        document.body.appendChild(sp);
        sp.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(Math.random()-0.5)*150}px, ${(Math.random()-0.5)*150}px) scale(0)`,opacity:0}], {duration:600});
        setTimeout(() => sp.remove(), 600);
    }
});