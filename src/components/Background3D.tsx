import { useEffect, useRef } from 'react';

interface Background3DProps {
  darkMode: boolean;
}

const Background3D = ({ darkMode }: Background3DProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const canvasEl = canvas as HTMLCanvasElement; // non-null alias for TS
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    canvasEl.width = window.innerWidth;
    canvasEl.height = window.innerHeight;

    // Mouse-driven parallax center (normalized 0..1)
    const mouse = { x: 0.5, y: 0.5 };

    const particles: Particle[] = [];
    const particleCount = 160;

    class Particle {
      x: number;
      y: number;
      z: number;
      size: number;
      speedX: number;
      speedY: number;
      speedZ: number;
      color: string;
      trail: number;

      constructor() {
        this.x = Math.random() * canvasEl.width;
        this.y = Math.random() * canvasEl.height;
        this.z = Math.random() * 1000;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.speedZ = (Math.random() - 0.5) * 2;
        this.color = darkMode
          ? `rgba(${Math.random() > 0.5 ? '251, 146, 60' : '239, 68, 68'}, ${Math.random() * 0.5 + 0.3})`
          : `rgba(${Math.random() > 0.5 ? '251, 146, 60' : '239, 68, 68'}, ${Math.random() * 0.3 + 0.2})`;
        this.trail = Math.random();
      }

      update() {
        // Flow-field motion influenced by time and position for organic curves
        const t = performance.now() * 0.00025;
        const angle = Math.sin((this.x * 0.002) + t) * Math.cos((this.y * 0.002) - t) * Math.PI * 2;
        this.speedX += Math.cos(angle) * 0.02;
        this.speedY += Math.sin(angle) * 0.02;

        // Soft attraction toward parallax-shifted center
        const centerX = canvasEl.width * (0.3 + mouse.x * 0.4); // between 0.3w and 0.7w
        const centerY = canvasEl.height * (0.35 + mouse.y * 0.3); // between 0.35h and 0.65h
        this.speedX += (centerX - this.x) * 0.00003;
        this.speedY += (centerY - this.y) * 0.00003;

        // Gentle depth breathing
        this.speedZ += Math.sin(t + this.trail * Math.PI * 2) * 0.02;

        // Damping to keep speeds bounded
        this.speedX *= 0.985;
        this.speedY *= 0.985;
        this.speedZ *= 0.99;

        this.x += this.speedX;
        this.y += this.speedY;
        this.z += this.speedZ;

        if (this.x < 0 || this.x > canvasEl.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvasEl.height) this.speedY *= -1;
        if (this.z < 0 || this.z > 1000) this.speedZ *= -1;
      }

      draw() {
        if (!ctx) return;

        const scale = 1000 / (1000 + this.z);
        // Parallax shift: move vanishing point with mouse
        const vpX = canvasEl.width * (0.5 + (mouse.x - 0.5) * 0.15);
        const vpY = canvasEl.height * (0.5 + (mouse.y - 0.5) * 0.12);
        const x2d = (this.x - vpX) * scale + vpX;
        const y2d = (this.y - vpY) * scale + vpY;
        const size2d = this.size * scale;

        // Depth-based glow and subtle twinkle
        const depthAlpha = Math.max(0.15, Math.min(0.9, 1 - this.z / 1100));
        ctx.beginPath();
        ctx.shadowBlur = 12 * (1 - this.z / 1200);
        ctx.shadowColor = this.color;
        ctx.globalAlpha = depthAlpha;
        ctx.arc(x2d, y2d, size2d, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      // Motion trails: fade previous frame slightly instead of full clear
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = darkMode ? 'rgba(3, 7, 18, 0.08)' : 'rgba(248, 250, 252, 0.06)';
      ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

      // Soft vignette/light gradient for depth
      const grad = ctx.createRadialGradient(
        canvasEl.width * 0.55,
        canvasEl.height * 0.45,
        Math.min(canvasEl.width, canvasEl.height) * 0.1,
        canvasEl.width * 0.5,
        canvasEl.height * 0.5,
        Math.max(canvasEl.width, canvasEl.height) * 0.8
      );
      if (darkMode) {
        grad.addColorStop(0, 'rgba(255, 153, 102, 0.06)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        grad.addColorStop(0, 'rgba(255, 153, 102, 0.04)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

      particles.forEach((particle, i) => {
        particle.update();
        particle.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particle.x - particles[j].x;
          const dy = particle.y - particles[j].y;
          const dz = particle.z - particles[j].z;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distance < 150) {
            const scale1 = 1000 / (1000 + particle.z);
            const scale2 = 1000 / (1000 + particles[j].z);

            const vpX = canvasEl.width * (0.5 + (mouse.x - 0.5) * 0.15);
            const vpY = canvasEl.height * (0.5 + (mouse.y - 0.5) * 0.12);
            const x1 = (particle.x - vpX) * scale1 + vpX;
            const y1 = (particle.y - vpY) * scale1 + vpY;
            const x2 = (particles[j].x - vpX) * scale2 + vpX;
            const y2 = (particles[j].y - vpY) * scale2 + vpY;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            const lineAlphaBase = darkMode ? 0.14 : 0.08;
            const depthFactor = (2 - (particle.z + particles[j].z) / 1000) * 0.5; // nearer = brighter
            const alpha = Math.max(0, lineAlphaBase * (1 - distance / 150) * depthFactor);
            ctx.strokeStyle = `rgba(251, 146, 60, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvasEl.width = window.innerWidth;
      canvasEl.height = window.innerHeight;
    };

    const handleMouse = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouse);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none mix-blend-screen"
      style={{ opacity: darkMode ? 0.75 : 0.55 }}
    />
  );
};

export default Background3D;
