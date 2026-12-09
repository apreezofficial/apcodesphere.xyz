const particles = [
  { src: '/particles/p1.png', top: '4%', left: '2%', size: 150, rot: -8, delay: 0, dur: 26 },
  { src: '/particles/p2.png', top: '12%', left: '84%', size: 130, rot: 6, delay: 3, dur: 30 },
  { src: '/particles/p3.png', top: '34%', left: '-2%', size: 120, rot: 10, delay: 6, dur: 28 },
  { src: '/particles/p4.png', top: '46%', left: '88%', size: 140, rot: -5, delay: 2, dur: 32 },
  { src: '/particles/p5.png', top: '66%', left: '3%', size: 130, rot: 4, delay: 8, dur: 27 },
  { src: '/particles/p6.png', top: '74%', left: '86%', size: 110, rot: -10, delay: 5, dur: 29 },
  { src: '/particles/p7.png', top: '88%', left: '20%', size: 120, rot: 7, delay: 4, dur: 31 },
  { src: '/particles/p8.png', top: '82%', left: '66%', size: 100, rot: -3, delay: 9, dur: 25 },
  { src: '/particles/p9.png', top: '24%', left: '40%', size: 90, rot: 12, delay: 7, dur: 33 },
];

/** Dribbble shots drifting slowly behind the page. Hidden in plain mode and for reduced motion. */
export default function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <img
          key={p.src}
          src={p.src}
          alt=""
          width={p.size}
          height={Math.round((p.size * 470) / 626)}
          className="particle"
          style={{
            top: p.top,
            left: p.left,
            transform: `rotate(${p.rot}deg)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}
