'use client';

import { useEffect, useRef } from 'react';

interface ExplodingCanvasProps {
    progress: number;
}

export default function ExplodingCanvas({ progress }: ExplodingCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const render = () => {
            // Handle High DPI
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            // Resize only if needed
            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
                ctx.scale(dpr, dpr);
            }

            const width = rect.width;
            const height = rect.height;

            // Clear Canvas
            ctx.clearRect(0, 0, width, height);

            // Center coordinates
            const cx = width / 2;
            const cy = height / 2;

            // --- Draw "Tech Setup" Parts ---
            // We'll simulate 3D via 2D projection with simple perspective shifts
            // Progress 0 = Assembled, Progress 1 = Fully Exploded

            // Ease the progress for smoother animation
            const easedProgress = Math.pow(progress, 0.8);

            // --- 1. Monitor (Center) ---
            // Moves up and back slightly
            const monitorY = cy - 50 - (easedProgress * 150);
            const monitorScale = 1 - (easedProgress * 0.1);

            ctx.save();
            ctx.translate(cx, monitorY);
            ctx.scale(monitorScale, monitorScale);

            // Stand
            ctx.fillStyle = '#333';
            ctx.fillRect(-10, 60, 20, 40);
            ctx.fillStyle = '#222';
            ctx.beginPath();
            ctx.moveTo(-20, 100);
            ctx.lineTo(20, 100);
            ctx.lineTo(30, 110);
            ctx.lineTo(-30, 110);
            ctx.fill();

            // Screen Bezel
            ctx.fillStyle = '#111';
            ctx.roundRect(-100, -60, 200, 120, 5);
            ctx.fill();

            // Screen Display (Glows based on scroll)
            const gradient = ctx.createLinearGradient(-90, -50, 90, 50);
            gradient.addColorStop(0, `rgba(0, 71, 171, ${1 - easedProgress * 0.5})`); // Blue
            gradient.addColorStop(1, `rgba(0, 200, 150, ${1 - easedProgress * 0.5})`); // Green
            ctx.fillStyle = gradient;
            ctx.fillRect(-95, -55, 190, 110);

            // Code Lines on Monitor
            ctx.fillStyle = `rgba(255, 255, 255, ${0.4 - easedProgress * 0.4})`;
            for (let i = 0; i < 5; i++) {
                ctx.fillRect(-80, -40 + (i * 15), 100 + Math.random() * 50, 8);
            }

            ctx.restore();


            // --- 2. Laptop (Left) ---
            // Moves Left and Rotates
            const laptopX = cx - 180 - (easedProgress * 250);
            const laptopY = cy + 50 - (easedProgress * 50);
            const laptopRot = -0.2 - (easedProgress * 0.5);

            ctx.save();
            ctx.translate(laptopX, laptopY);
            ctx.rotate(laptopRot);

            // Base
            ctx.fillStyle = '#888';
            ctx.fillRect(-60, 0, 120, 10);
            // Lidl
            ctx.fillStyle = '#666';
            ctx.beginPath();
            ctx.moveTo(-60, 0);
            ctx.lineTo(60, 0);
            ctx.lineTo(55, -80);
            ctx.lineTo(-55, -80);
            ctx.fill();
            // Logo
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, -40, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();


            // --- 3. Keyboard (Bottom Center) ---
            // Moves Down and tilts
            const kbY = cy + 120 + (easedProgress * 200);
            const kbRot = easedProgress * 0.1;

            ctx.save();
            ctx.translate(cx, kbY);
            ctx.rotate(kbRot);

            ctx.fillStyle = '#e0e0e0';
            ctx.roundRect(-70, -20, 140, 40, 4);
            ctx.fill();

            // Keys
            ctx.fillStyle = '#333';
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 10; c++) {
                    ctx.fillRect(-60 + (c * 12), -12 + (r * 10), 8, 6);
                }
            }

            ctx.restore();

            // --- 4. Mouse (Bottom Right) ---
            // Moves Right and Down
            const mouseX = cx + 120 + (easedProgress * 200);
            const mouseY = cy + 100 + (easedProgress * 150);
            const mouseRot = 0.1 + (easedProgress * 0.4);

            ctx.save();
            ctx.translate(mouseX, mouseY);
            ctx.rotate(mouseRot);

            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.ellipse(0, 0, 15, 25, 0, 0, Math.PI * 2);
            ctx.fill();
            // Wheel
            ctx.fillStyle = '#00C896';
            ctx.fillRect(-2, -10, 4, 8);

            ctx.restore();

            // --- Particles (Explosion Debris) ---
            // Only visible when progress > 0
            if (progress > 0.05) {
                const particleCount = 20;
                for (let i = 0; i < particleCount; i++) {
                    // Pseudo-random based on index to keep frame consistency without storing state
                    const angle = (i * 137.5) * (Math.PI / 180);
                    const dist = 50 + (easedProgress * 400 * ((i % 5) + 1) / 2);
                    const px = cx + Math.cos(angle) * dist;
                    const py = cy + Math.sin(angle) * dist;

                    ctx.globalAlpha = Math.max(0, 1 - easedProgress); // Fade out
                    ctx.fillStyle = i % 2 === 0 ? '#FFD700' : '#00C896';
                    const size = 3 + (i % 3);

                    ctx.beginPath();
                    if (i % 2 === 0) {
                        ctx.rect(px, py, size, size);
                    } else {
                        ctx.arc(px, py, size / 2, 0, Math.PI * 2);
                    }
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [progress]);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
