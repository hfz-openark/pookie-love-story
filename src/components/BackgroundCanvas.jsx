import React, { useEffect, useRef } from 'react';

export default function BackgroundCanvas({ heartBurstTrigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Sakura Petals
    const petals = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 6,
      speedY: Math.random() * 1.2 + 0.6,
      speedX: Math.random() * 0.8 - 0.4,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      opacity: Math.random() * 0.5 + 0.4,
    }));

    // Twinkling Stars
    const stars = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
    }));

    // Floating Hearts & Bubbles
    const floaters = Array.from({ length: 15 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.8 + 0.3,
      wobble: Math.random() * Math.PI * 2,
      type: Math.random() > 0.4 ? 'heart' : 'bubble',
      color: Math.random() > 0.5 ? '#FFC1D9' : '#FFD6E7',
    }));

    // Mouse Trail Particles
    const particles = [];

    const handleMouseMove = (e) => {
      if (Math.random() > 0.3) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2 - 1,
          size: Math.random() * 10 + 6,
          life: 1,
          decay: Math.random() * 0.03 + 0.02,
          type: Math.random() > 0.5 ? 'sparkle' : 'heart',
          color: Math.random() > 0.5 ? '#FF4D8D' : '#FFC1D9',
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Trigger Heart Burst on action
    if (heartBurstTrigger) {
      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x: width / 2,
          y: height / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 14 + 8,
          life: 1,
          decay: 0.015,
          type: 'heart',
          color: '#FF4D8D',
        });
      }
    }

    // Draw functions
    const drawHeart = (ctx, x, y, size, color, alpha = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      // top left curve
      ctx.bezierCurveTo(
        0, 0,
        -size / 2, 0,
        -size / 2, topCurveHeight
      );
      // bottom left curve
      ctx.bezierCurveTo(
        -size / 2, (size + topCurveHeight) / 2,
        0, size,
        0, size
      );
      // bottom right curve
      ctx.bezierCurveTo(
        0, size,
        size / 2, (size + topCurveHeight) / 2,
        size / 2, topCurveHeight
      );
      // top right curve
      ctx.bezierCurveTo(
        size / 2, 0,
        0, 0,
        0, topCurveHeight
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (ctx, p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = '#FFB6C1';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(p.size / 2, -p.size, p.size, 0);
      ctx.quadraticCurveTo(p.size / 2, p.size / 2, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (ctx, x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(Math.cos((i * Math.PI) / 2) * size, Math.sin((i * Math.PI) / 2) * size);
        ctx.lineTo(Math.cos((i * Math.PI) / 2 + Math.PI / 4) * (size / 3), Math.sin((i * Math.PI) / 2 + Math.PI / 4) * (size / 3));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Stars
      stars.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 1 || s.alpha < 0.2) s.speed = -s.speed;
        ctx.save();
        ctx.globalAlpha = Math.abs(s.alpha);
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Render Petals
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.5;
        p.rotation += p.rotSpeed;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        drawPetal(ctx, p);
      });

      // Render Floaters
      floaters.forEach((f) => {
        f.y -= f.speedY;
        f.wobble += 0.02;
        f.x += Math.sin(f.wobble) * 0.4;
        if (f.y < -30) {
          f.y = height + 30;
          f.x = Math.random() * width;
        }
        if (f.type === 'heart') {
          drawHeart(ctx, f.x, f.y, f.size, f.color, 0.45);
        } else {
          ctx.save();
          ctx.globalAlpha = 0.35;
          ctx.strokeStyle = '#FFC1D9';
          ctx.lineWidth = 1.5;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      });

      // Render Cursor Trail Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= pt.decay;
        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        if (pt.type === 'heart') {
          drawHeart(ctx, pt.x, pt.y, pt.size * pt.life, pt.color, pt.life);
        } else {
          drawSparkle(ctx, pt.x, pt.y, pt.size * pt.life, pt.color, pt.life);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [heartBurstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
