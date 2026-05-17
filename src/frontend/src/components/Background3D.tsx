interface OrbDef {
  w: number;
  h: number;
  color: string;
  opacity: number;
  duration: string;
  delay: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
}

const orbs: (OrbDef & { id: string })[] = [
  {
    id: "orb-1",
    w: 500,
    h: 500,
    top: "-15%",
    left: "-10%",
    color: "#D4AF8F",
    opacity: 0.1,
    duration: "18s",
    delay: "0s",
  },
  {
    id: "orb-2",
    w: 350,
    h: 350,
    bottom: "5%",
    right: "-8%",
    color: "#C4956A",
    opacity: 0.08,
    duration: "22s",
    delay: "2s",
  },
  {
    id: "orb-3",
    w: 250,
    h: 250,
    top: "40%",
    left: "30%",
    color: "#8B7355",
    opacity: 0.06,
    duration: "15s",
    delay: "4s",
  },
  {
    id: "orb-4",
    w: 200,
    h: 200,
    top: "10%",
    right: "20%",
    color: "#D4AF8F",
    opacity: 0.07,
    duration: "20s",
    delay: "1s",
  },
];

interface ShapeDef {
  w: number;
  h: number;
  radius: string;
  rot: string;
  delay: string;
  dur: string;
  color: string;
  opacity: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
}

const shapes: (ShapeDef & { id: string })[] = [
  {
    id: "shape-1",
    w: 90,
    h: 90,
    top: "18%",
    left: "7%",
    radius: "50%",
    rot: "0deg",
    delay: "0s",
    dur: "8s",
    color: "linear-gradient(135deg,#C4956A,#D4AF8F)",
    opacity: 0.12,
  },
  {
    id: "shape-2",
    w: 60,
    h: 60,
    top: "55%",
    right: "8%",
    radius: "30%",
    rot: "45deg",
    delay: "1s",
    dur: "10s",
    color: "linear-gradient(135deg,#8B7355,#C4956A)",
    opacity: 0.1,
  },
  {
    id: "shape-3",
    w: 44,
    h: 44,
    top: "75%",
    left: "20%",
    radius: "12px",
    rot: "20deg",
    delay: "2s",
    dur: "7s",
    color: "linear-gradient(135deg,#D4AF8F,#8B7355)",
    opacity: 0.14,
  },
  {
    id: "shape-4",
    w: 70,
    h: 70,
    top: "30%",
    right: "15%",
    radius: "50%",
    rot: "0deg",
    delay: "3s",
    dur: "9s",
    color: "linear-gradient(135deg,#C4956A,#8B7355)",
    opacity: 0.09,
  },
  {
    id: "shape-5",
    w: 100,
    h: 100,
    bottom: "18%",
    right: "25%",
    radius: "50%",
    rot: "0deg",
    delay: "1.5s",
    dur: "12s",
    color: "linear-gradient(135deg,#D4AF8F,#C4956A)",
    opacity: 0.07,
  },
  {
    id: "shape-6",
    w: 35,
    h: 35,
    top: "65%",
    left: "50%",
    radius: "50%",
    rot: "0deg",
    delay: "0.5s",
    dur: "5s",
    color: "linear-gradient(135deg,#8B7355,#D4AF8F)",
    opacity: 0.18,
  },
  {
    id: "shape-7",
    w: 50,
    h: 50,
    top: "8%",
    left: "45%",
    radius: "30%",
    rot: "30deg",
    delay: "2.5s",
    dur: "11s",
    color: "linear-gradient(135deg,#C4956A,#D4AF8F)",
    opacity: 0.1,
  },
  {
    id: "shape-8",
    w: 80,
    h: 80,
    bottom: "30%",
    left: "8%",
    radius: "20px",
    rot: "15deg",
    delay: "4s",
    dur: "13s",
    color: "linear-gradient(135deg,#D4AF8F,#8B7355)",
    opacity: 0.08,
  },
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 4.8) % 92)}%`,
  bottom: `${5 + ((i * 9) % 50)}%`,
  size: 2 + (i % 3),
  delay: `${(i * 0.35) % 6}s`,
  duration: `${2 + (i % 4)}s`,
}));

const rings = [
  {
    id: "ring-1",
    w: 600,
    h: 600,
    opacity: 0.06,
    color: "rgba(196,149,106,0.18)",
    dur: "28s",
  },
  {
    id: "ring-2",
    w: 420,
    h: 420,
    opacity: 0.05,
    color: "rgba(212,175,143,0.14)",
    dur: "35s",
  },
  {
    id: "ring-3",
    w: 280,
    h: 280,
    opacity: 0.07,
    color: "rgba(139,115,85,0.12)",
    dur: "22s",
  },
];

export default function Background3D() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    >
      {/* Blurred orbs */}
      {orbs.map((o) => (
        <div
          key={o.id}
          className="animate-pulse-glow"
          style={{
            position: "absolute",
            width: o.w,
            height: o.h,
            borderRadius: "50%",
            background: o.color,
            filter: "blur(80px)",
            opacity: o.opacity,
            top: o.top,
            bottom: o.bottom,
            left: o.left,
            right: o.right,
            animationDuration: o.duration,
            animationDelay: o.delay,
          }}
        />
      ))}

      {/* Spinning rings centered */}
      {rings.map((r, i) => (
        <div
          key={r.id}
          style={{
            position: "absolute",
            width: r.w,
            height: r.h,
            top: "50%",
            left: "50%",
            marginTop: -r.h / 2,
            marginLeft: -r.w / 2,
            border: `1px solid ${r.color}`,
            borderRadius: "50%",
            opacity: r.opacity,
            animation:
              i % 2 === 0
                ? `spin-slow ${r.dur} linear infinite`
                : `spin-reverse ${r.dur} linear infinite`,
          }}
        />
      ))}

      {/* Geometric shapes */}
      {shapes.map((s) => (
        <div
          key={s.id}
          className="animate-float"
          style={{
            position: "absolute",
            width: s.w,
            height: s.h,
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            right: s.right,
            background: s.color,
            borderRadius: s.radius,
            transform: `rotate(${s.rot})`,
            opacity: s.opacity,
            animationDelay: s.delay,
            animationDuration: s.dur,
          }}
        />
      ))}

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={`particle-${p.id}`}
          className="rounded-full animate-particle-rise"
          style={{
            position: "absolute",
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            background: "#C4956A",
            opacity: 0.5,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      {/* Morphing blob */}
      <div
        className="animate-morph animate-pulse-glow"
        style={{
          position: "absolute",
          width: 180,
          height: 180,
          bottom: "10%",
          right: "12%",
          background:
            "linear-gradient(135deg, rgba(212,175,143,0.3), rgba(196,149,106,0.2))",
          filter: "blur(20px)",
          opacity: 0.6,
        }}
      />

      {/* Top gradient veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(245,241,232,0.3) 0%, transparent 40%, transparent 60%, rgba(245,241,232,0.2) 100%)",
        }}
      />
    </div>
  );
}
