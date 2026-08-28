/* =========================================================
   GDG-style Background Effect
   - Full-screen canvas particle network (drifting nodes + connecting lines)
   - Custom circular cursor ring that follows the mouse
   Colors: Google Blue (#4285F4), Green (#34A853), Yellow (#FBBC05), Red (#EA4335)
   Drop this file in, then load it with <script src="background-effect.js" defer></script>
   ========================================================= */

   (function () {
      "use strict";
    
      const COLORS = ["#4285F4", "#34A853", "#FBBC05", "#EA4335"];
    
      /* ---------- 1. Canvas particle background ---------- */
    
      const canvas = document.createElement("canvas");
      canvas.style.position = "fixed";
      canvas.style.inset = "0";
      canvas.style.zIndex = "0";
      canvas.style.pointerEvents = "none";
      document.body.appendChild(canvas);
    
      const ctx = canvas.getContext("2d");
      let width, height, particles;
    
      function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    
      function createParticles(count) {
        particles = [];
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 1.5 + 1,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
          });
        }
      }
    
      function step() {
        ctx.clearRect(0, 0, width, height);
    
        // Update + draw particles
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
    
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
    
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.7;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
    
        // Connect nearby particles with faint lines
        const maxDist = 130;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
    
            if (dist < maxDist) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = "rgba(66, 133, 244, " + (1 - dist / maxDist) * 0.25 + ")";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
    
        requestAnimationFrame(step);
      }
    
      function initBackground() {
        resize();
        const density = Math.floor((width * height) / 14000); // scales with screen size
        createParticles(Math.min(density, 140));
        requestAnimationFrame(step);
      }
    
      window.addEventListener("resize", () => {
        resize();
        createParticles(Math.min(Math.floor((width * height) / 14000), 140));
      });
    
      /* ---------- 2. Custom cursor ring ---------- */
    
      const ring = document.createElement("div");
      Object.assign(ring.style, {
        position: "fixed",
        zIndex: "9997",
        pointerEvents: "none",
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        border: "1.5px solid rgba(52, 168, 83, 0.4)",
        transition: "border-color 0.25s, transform 0.1s",
        transform: "translate(-50%, -50%)",
        willChange: "left, top",
      });
      document.body.appendChild(ring);
    
      let mouseX = 0,
        mouseY = 0,
        ringX = 0,
        ringY = 0;
    
      document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });
    
      function animateRing() {
        // simple easing so the ring trails slightly behind the real cursor
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";
        requestAnimationFrame(animateRing);
      }
      requestAnimationFrame(animateRing);
    
      // Optional: hide native cursor on devices with a real mouse (uncomment if desired)
      // if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      //   document.body.style.cursor = "none";
      // }
    
      /* ---------- Init ---------- */
      initBackground();
    })();
    