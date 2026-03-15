'use client';

import { useEffect, useRef } from 'react';

const LABELS = ['Q1', 'Q2', 'Q3', 'Q4', 'Q1', 'Q2', 'Q3', 'Q4'];
const BEFORE = [65, 70, 62, 75, 68, 72, 66, 71];
const AFTER = [45, 48, 40, 50, 42, 46, 39, 44];

export function ValueChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      canvas!.style.width = rect.width + 'px';
      canvas!.style.height = rect.height + 'px';
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      const w = canvas!.width / dpr;
      const h = canvas!.height / dpr;
      ctx!.clearRect(0, 0, w, h);

      const pad = 40;
      const barW = 24;
      const maxH = h - pad * 2 - 30;
      const totalBarWidth = barW * 2 + 4;
      const groupGap = (w - pad * 2) / LABELS.length;

      // grid lines
      for (let i = 0; i <= 4; i++) {
        const y = pad + (maxH / 4) * i;
        ctx!.beginPath();
        ctx!.moveTo(pad, y);
        ctx!.lineTo(w - pad, y);
        ctx!.strokeStyle = 'rgba(241, 245, 249, 0.05)';
        ctx!.lineWidth = 1;
        ctx!.stroke();
      }

      LABELS.forEach((label, i) => {
        const x = pad + groupGap * i + groupGap / 2 - totalBarWidth / 2;
        const bh = (BEFORE[i] / 100) * maxH;
        const ah = (AFTER[i] / 100) * maxH;

        // before bar
        ctx!.fillStyle = 'rgba(241, 245, 249, 0.06)';
        ctx!.fillRect(x, pad + maxH - bh, barW, bh);

        // after bar
        const gradient = ctx!.createLinearGradient(0, pad + maxH - ah, 0, pad + maxH);
        gradient.addColorStop(0, 'rgba(20, 184, 166, 0.7)');
        gradient.addColorStop(1, 'rgba(20, 184, 166, 0.2)');
        ctx!.fillStyle = gradient;
        ctx!.fillRect(x + barW + 4, pad + maxH - ah, barW, ah);

        // label
        ctx!.fillStyle = 'rgba(241, 245, 249, 0.3)';
        ctx!.font = '10px Plus Jakarta Sans, sans-serif';
        ctx!.textAlign = 'center';
        ctx!.fillText(label, x + totalBarWidth / 2, h - pad + 15);
      });

      // legend
      ctx!.fillStyle = 'rgba(241, 245, 249, 0.08)';
      ctx!.fillRect(w - 160, 15, 10, 10);
      ctx!.fillStyle = 'rgba(20, 184, 166, 0.6)';
      ctx!.fillRect(w - 80, 15, 10, 10);
      ctx!.fillStyle = 'rgba(241, 245, 249, 0.35)';
      ctx!.font = '10px Plus Jakarta Sans, sans-serif';
      ctx!.textAlign = 'left';
      ctx!.fillText('Before', w - 145, 24);
      ctx!.fillText('After', w - 65, 24);

      // trend line
      ctx!.beginPath();
      LABELS.forEach((_, i) => {
        const x = pad + groupGap * i + groupGap / 2;
        const y = pad + maxH - (AFTER[i] / 100) * maxH;
        i === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
      });
      ctx!.strokeStyle = 'rgba(20, 184, 166, 0.45)';
      ctx!.lineWidth = 1.5;
      ctx!.setLineDash([4, 4]);
      ctx!.stroke();
      ctx!.setLineDash([]);

      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
