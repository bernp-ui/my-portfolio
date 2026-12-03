import { useEffect, useRef } from "react";
// living canvas.tsx

interface SweepingArc {
  startXRatio: number;
  startYRatio: number;
  cp1XRatio: number;
  cp1YRatio: number;
  cp2XRatio: number;
  cp2YRatio: number;
  endXRatio: number;
  endYRatio: number;
  width: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface StardustMote {
  arcIndex: number;
  t: number;
  speed: number;
  offsetX: number;
  offsetY: number;
  size: number;
  alpha: number;
  twinklePhase: number;
}

// ==========================================================================
// CANVAS COLORS (CHANGE COLORS HERE)
// ==========================================================================
const ARC_HIGHLIGHT_RGB = "186, 232, 255"; // Bright icy-cyan highlight along the sweeping curve
const ARC_MID_RGB = "56, 189, 248";       // Main electric sky-blue ribbon glow
const ARC_SHADOW_RGB = "15, 76, 175";      // Deep royal-blue outer fade
const STARDUST_RGB = "224, 245, 255";      // Fine stardust sparkles riding the stream

export default function LivingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let arcs: SweepingArc[] = [];
    let motes: StardustMote[] = [];
    const pointer: { x: number | null; y: number | null } = { x: null, y: null };

    const initScene = () => {
      // Sweeping curved ribbons framing the upper-left and lower-right of the cloud
      arcs = [
        // Upper-left to center-right sweeping stream
        {
          startXRatio: -0.04,
          startYRatio: 0.44,
          cp1XRatio: 0.22,
          cp1YRatio: 0.14,
          cp2XRatio: 0.48,
          cp2YRatio: 0.22,
          endXRatio: 0.72,
          endYRatio: 0.34,
          width: 74,
          alpha: 0.24,
          speed: 0.008,
          phase: 0.3,
        },
        {
          startXRatio: -0.02,
          startYRatio: 0.48,
          cp1XRatio: 0.24,
          cp1YRatio: 0.19,
          cp2XRatio: 0.50,
          cp2YRatio: 0.26,
          endXRatio: 0.78,
          endYRatio: 0.37,
          width: 26,
          alpha: 0.42,
          speed: 0.011,
          phase: 1.4,
        },
        {
          startXRatio: 0.0,
          startYRatio: 0.50,
          cp1XRatio: 0.25,
          cp1YRatio: 0.22,
          cp2XRatio: 0.52,
          cp2YRatio: 0.28,
          endXRatio: 0.84,
          endYRatio: 0.39,
          width: 6,
          alpha: 0.6,
          speed: 0.014,
          phase: 2.2,
        },
        // Lower-left through center to lower-right sweeping stream
        {
          startXRatio: 0.18,
          startYRatio: 0.88,
          cp1XRatio: 0.42,
          cp1YRatio: 0.64,
          cp2XRatio: 0.74,
          cp2YRatio: 0.84,
          endXRatio: 1.04,
          endYRatio: 0.54,
          width: 78,
          alpha: 0.22,
          speed: -0.007,
          phase: 0.9,
        },
        {
          startXRatio: 0.22,
          startYRatio: 0.90,
          cp1XRatio: 0.45,
          cp1YRatio: 0.68,
          cp2XRatio: 0.76,
          cp2YRatio: 0.82,
          endXRatio: 1.04,
          endYRatio: 0.58,
          width: 28,
          alpha: 0.38,
          speed: -0.010,
          phase: 2.0,
        },
        {
          startXRatio: 0.26,
          startYRatio: 0.92,
          cp1XRatio: 0.48,
          cp1YRatio: 0.71,
          cp2XRatio: 0.78,
          cp2YRatio: 0.80,
          endXRatio: 1.04,
          endYRatio: 0.61,
          width: 6,
          alpha: 0.52,
          speed: -0.013,
          phase: 3.1,
        },
      ];

      // Fine stardust specks concentrated along the curved streams
      motes = Array.from({ length: 280 }, () => {
        const arcIndex = Math.random() > 0.45 ? 1 : 4;
        return {
          arcIndex,
          t: Math.random(),
          speed: (Math.random() * 0.0006 + 0.0002) * (arcIndex === 1 ? 1 : -1),
          offsetX: (Math.random() - 0.5) * 72,
          offsetY: (Math.random() - 0.55) * 78,
          size: Math.random() * 1.45 + 0.45,
          alpha: Math.random() * 0.8 + 0.22,
          twinklePhase: Math.random() * Math.PI * 2,
        };
      });
    };

    const getArcPoints = (a: SweepingArc) => {
      const swayA = Math.sin(a.phase) * 16;
      const swayB = Math.cos(a.phase * 0.85) * 16;

      return {
        p0: { x: width * a.startXRatio, y: height * a.startYRatio + swayA * 0.4 },
        p1: { x: width * a.cp1XRatio, y: height * a.cp1YRatio + swayA },
        p2: { x: width * a.cp2XRatio, y: height * a.cp2YRatio + swayB },
        p3: { x: width * a.endXRatio, y: height * a.endYRatio - swayB * 0.4 },
      };
    };

    const evalBezier = (
      t: number,
      p0: { x: number; y: number },
      p1: { x: number; y: number },
      p2: { x: number; y: number },
      p3: { x: number; y: number }
    ) => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      return {
        x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
        y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y,
      };
    };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initScene();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = "screen";

      for (const a of arcs) {
        a.phase += a.speed;
        const { p0, p1, p2, p3 } = getArcPoints(a);

        const grad = ctx.createLinearGradient(p0.x, p0.y, p3.x, p3.y);
        grad.addColorStop(0, `rgba(${ARC_SHADOW_RGB}, 0)`);
        grad.addColorStop(0.25, `rgba(${ARC_MID_RGB}, ${a.alpha})`);
        grad.addColorStop(0.55, `rgba(${ARC_HIGHLIGHT_RGB}, ${a.alpha * 1.25})`);
        grad.addColorStop(0.85, `rgba(${ARC_MID_RGB}, ${a.alpha * 0.85})`);
        grad.addColorStop(1, `rgba(${ARC_SHADOW_RGB}, 0)`);

        ctx.save();
        ctx.filter = a.width > 30 ? "blur(15px)" : a.width > 10 ? "blur(4px)" : "blur(1px)";
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = a.width;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
      }

      for (const m of motes) {
        m.t += m.speed;
        m.twinklePhase += 0.025;

        if (m.t > 1) m.t -= 1;
        if (m.t < 0) m.t += 1;

        const arc = arcs[m.arcIndex];
        if (!arc) continue;

        const { p0, p1, p2, p3 } = getArcPoints(arc);
        const pt = evalBezier(m.t, p0, p1, p2, p3);

        let mx = pt.x + m.offsetX;
        let my = pt.y + m.offsetY;

        if (pointer.x !== null && pointer.y !== null) {
          const dx = mx - pointer.x;
          const dy = my - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const push = ((130 - dist) / 130) * 12;
            mx += (dx / dist) * push;
            my += (dy / dist) * push;
          }
        }

        const fade = Math.sin(m.t * Math.PI);
        const twinkle = 0.6 + Math.sin(m.twinklePhase) * 0.4;
        const opacity = m.alpha * fade * twinkle;

        ctx.beginPath();
        ctx.arc(mx, my, m.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${STARDUST_RGB}, ${opacity})`;
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handleMouseLeave = () => {
      pointer.x = null;
      pointer.y = null;
    };

    resizeCanvas();
    render();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} id="living-canvas" aria-hidden="true" />;
}