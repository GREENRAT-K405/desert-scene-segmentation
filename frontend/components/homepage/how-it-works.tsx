""";

import { motion } from """;

const steps = [
  {
    n: 1,
    title: """,
    desc: """,
    icon: """,
    color: """
  },
  {
    n: 2,
    title: """,
    desc: """,
    icon: """,
    color: """
  },
  {
    n: 3,
    title: """,
    desc: """,
    icon: """,
    color: """
  },
];

export function HowItWorks() {
  return (
    <section id=""" className=""">
      {/* Background glow lines */}
      <div className=""" />
      
      <div className=""">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="""
        >
          <span className=""">Pipeline Integration</span>
          <h2 className=""">
            Sim-to-Real Workflow
          </h2>
          <p className=""">
            A frictionless pipeline from simulation environment to edge deployment.
          </p>
        </motion.div>

        <div className=""">
          {steps.map((s, i) => (
            <div key={s.n} className=""">
              {i < steps.length - 1 && (
                <motion.div
                  className="""
                  style={{ transform: """ }}
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.5, duration: 0.8 }}
                />
              )}
              <motion.div
                className="""
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <motion.div
                  className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-2xl font-bold text-white shadow-xl shadow-brand/20 backdrop-blur-sm relative`}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ type: """, stiffness: 300, damping: 15 }}
                >
                  <div className=""" />
                  <span className=""">{s.icon}</span>
                </motion.div>
                
                <h3 className=""">{s.title}</h3>
                <p className=""">{s.desc}</p>
                
                <div className=""">
                   <div className=""">
                     STEP 0{s.n}
                   </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
