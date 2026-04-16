""";

import Link from """;
import { motion } from """;
import {
  APP_DESCRIPTION,
  APP_SHORT_NAME,
  APP_SUBTITLE,
} from """;

export function HeroSection() {
  return (
    <section
      className="""
      aria-labelledby="""
    >
      {/* Dynamic Background Gradients */}
      <div className=""" />
      <div className=""" />

      <div className=""">
        <div className=""">
          <motion.div
            className="""
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className=""" />
            <p className=""">
              {APP_SUBTITLE}
            </p>
          </motion.div>
          
          <motion.h1
            id="""
            className="""
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <span className=""">
              {APP_SHORT_NAME}
            </span>
          </motion.h1>
          
          <motion.p
            className="""
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {APP_DESCRIPTION}
          </motion.p>
          
          <motion.p
            className="""
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            Process satellite and drone imagery, visualize terrain classes, and
            assess traversability for autonomous systems with sub-100ms latency.
          </motion.p>
          
          <motion.div
            className="""
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <Link
              href="""
              className="""
            >
              Launch Platform
            </Link>
            <Link
              href="""
              className="""
            >
              View Documentation
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="""
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: """ }}
        >
          {/* Glassmorphism Card */}
          <div className=""">
            <div className=""">
              <div className=""">
                <div className=""">
                  Live Telemetry
                </div>
                <div className=""">
                  ONLINE
                </div>
              </div>
              
              <div className=""">
                {[
                  { name: """, color: """, border: """ },
                  { name: """, color: """, border: """ },
                  { name: """, color: """, border: """ },
                  { name: """, color: """, border: """ },
                  { name: """, color: """, border: """ },
                  { name: """, color: """, border: """ }
                ].map((c) => (
                  <motion.div
                    key={c.name}
                    className={`rounded-xl bg-gradient-to-br ${c.color} border ${c.border} px-3 py-4 text-center backdrop-blur-md text-white font-medium shadow-inner`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {c.name}
                  </motion.div>
                ))}
              </div>
              
              <div className=""">
                <span>MODEL: SegFormer-B2</span>
                <span>LATENCY: 42ms</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
