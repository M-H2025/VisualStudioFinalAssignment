document.addEventListener("DOMContentLoaded", () => {
    const orb = document.getElementById("music-orb");
    if (!orb) return;

    let x = 30;
    let y = 30;

    let vx = 180; 
    let vy = 140;

    let last = performance.now();

    function animate(now) {
        const dt = Math.min(0.033, (now - last) / 1000);
        last = now;

        const w = orb.offsetWidth;
        const h = orb.offsetHeight;

        const maxX = window.innerWidth - w - 10;
        const maxY = window.innerHeight - h - 10;

        x += vx * dt;
        y += vy * dt;

        if (x <= 10) { x = 10; vx *= -1; }
        else if (x >= maxX) { x = maxX; vx *= -1; }

        if (y <= 10) { y = 10; vy *= -1; }
        else if (y >= maxY) { y = maxY; vy *= -1; }

        orb.style.transform = `translate(${x}px, ${y}px)`;

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    document.addEventListener("click", () => {
        vx *= 1.05;
        vy *= 1.05;
    });
});


