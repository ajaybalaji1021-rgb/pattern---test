import React, { useEffect, useRef } from "react";

export default function StarryBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Resize canvas to full screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Stars data
    const stars = [];
    const starCount = 150;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        twinkleSpeed: 0.005 + Math.random() * 0.015,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
      });
    }

    // Shooting stars (falling stars) data
    const fallingStars = [];
    const maxFallingStars = 6;

    const createFallingStar = () => {
      // Spawn from top or left edge
      const side = Math.random() > 0.5;
      const startX = side ? Math.random() * canvas.width : 0;
      const startY = side ? 0 : Math.random() * canvas.height * 0.5;

      const angle = Math.PI / 6 + Math.random() * (Math.PI / 12); // ~30 to ~45 degrees diagonal
      const speed = 6 + Math.random() * 8;

      fallingStars.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        length: 80 + Math.random() * 120,
        opacity: 1,
        fadeSpeed: 0.01 + Math.random() * 0.02,
        width: 1.5 + Math.random() * 1.5,
      });
    };

    // Animation Loop
    const draw = () => {
      // Draw background gradient (dark night)
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#030712"); // Very dark purple-grey
      gradient.addColorStop(0.5, "#0b0f19"); // Deep midnight blue
      gradient.addColorStop(1, "#1e1b4b"); // Indigo night bottom
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update background stars
      stars.forEach((star) => {
        // Twinkle effect
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha >= 1) {
          star.alpha = 1;
          star.twinkleDir = -1;
        } else if (star.alpha <= 0.1) {
          star.alpha = 0.1;
          star.twinkleDir = 1;
        }

        ctx.beginPath();
        ctx.arc(
          star.x * canvas.width,
          star.y * canvas.height,
          star.radius,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(224, 242, 254, ${star.alpha})`; // Sky-100 color light blue
        ctx.fill();
      });

      // Spawn falling stars occasionally
      if (fallingStars.length < maxFallingStars && Math.random() < 0.008) {
        createFallingStar();
      }

      // Draw and update falling stars
      for (let i = fallingStars.length - 1; i >= 0; i--) {
        const fs = fallingStars[i];

        // Draw trail
        ctx.beginPath();
        const grad = ctx.createLinearGradient(
          fs.x,
          fs.y,
          fs.x - fs.dx * (fs.length / 10),
          fs.y - fs.dy * (fs.length / 10)
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${fs.opacity})`);
        grad.addColorStop(0.5, `rgba(186, 230, 253, ${fs.opacity * 0.4})`); // light blue
        grad.addColorStop(1, `rgba(99, 102, 241, 0)`); // fades out to transparent indigo

        ctx.strokeStyle = grad;
        ctx.lineWidth = fs.width;
        ctx.lineCap = "round";
        ctx.moveTo(fs.x, fs.y);
        ctx.lineTo(fs.x - fs.dx * 3, fs.y - fs.dy * 3); // short bright head
        ctx.lineTo(fs.x - fs.dx * (fs.length / 10), fs.y - fs.dy * (fs.length / 10)); // long tail
        ctx.stroke();

        // Update position
        fs.x += fs.dx;
        fs.y += fs.dy;
        fs.opacity -= fs.fadeSpeed;

        // Remove if off screen or fully faded
        if (
          fs.opacity <= 0 ||
          fs.x > canvas.width ||
          fs.y > canvas.height
        ) {
          fallingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
}
