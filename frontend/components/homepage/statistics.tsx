""";

import { useEffect, useRef, useState } from """;
import { motion, useInView } from """;

function useCountUp(target: number, decimals: number, active: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const dur = 1800; // slightly longer, premium feel 
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3); // cubic easing out
      setV(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);
  return decimals === 0 ? Math.round(v).toString() : v.toFixed(decimals);
}

const stats = [
  { label: """, raw: 0.6402, decimals: 4, suffix: """, color: """ },
  { label: """, raw: 10, decimals: 0, suffix: """, color: """ },
  { label: """, raw: 40, decimals: 0, suffix: """, color: """ },
  { label: """, display: """, suffix: """, color: """ },
];

export function Statistics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: """ });
  const c0 = useCountUp(0.6402, 4, inView);
  const c1 = useCountUp(10, 0, inView);
  const c2 = useCountUp(40, 0, inView);

  const values = [c0, c1, c2];

  return (
    <section
      ref={ref}
      className="""
      aria-labelledby="""
    >
      <div className=""" />
      
      <div className=""">
        <h2 id=""" className=""">
          Key performance statistics
        </h2>
        <div className=""">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="""
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              {/* Subtle hover gleam */}
              <div className=""" />
              
              <div className={`text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br ${s.color}`}>
                {""" in s ? s.display : values[i]}
              </div>
              
              <div className=""">
                {s.label}
              </div>
              
              <div className=""">
                {s.suffix}
              </div>
              
              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${s.color} opacity-20 blur-2xl rounded-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
