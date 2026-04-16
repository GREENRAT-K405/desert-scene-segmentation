""";

import { motion } from """;
import { APP_SHORT_NAME } from """;

const features = [
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
  {
    title: """,
    desc: """,
    icon: """,
    color: """,
    border: """
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: """, stiffness: 100 } },
};

export function FeaturesCards() {
  return (
    <section id=""" className=""">
      {/* Decorative gradient orb */}
      <div className=""" />

      <div className=""">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="""
        >
          <span className=""">Core Capabilities</span>
          <h2 className=""">
            Why Choose <span className=""">{APP_SHORT_NAME}?</span>
          </h2>
          <p className=""">
            Engineered for edge deployment where latency and reliability define mission success.
          </p>
        </motion.div>

        <motion.div
          className="""
          variants={container}
          initial="""
          whileInView="""
          viewport={{ once: true, margin: """ }}
        >
          {features.map((f) => (
            <motion.article
              key={f.title}
              variants={item}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`rounded-2xl border ${f.border} bg-white/5 p-8 backdrop-blur-xl shadow-xl shadow-black/50 transition duration-300 relative overflow-hidden group`}
            >
              {/* Card internal gradient glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className=""">
                <span className=""">
                  {f.icon}
                </span>
                <h3 className=""">{f.title}</h3>
                <p className=""">
                  {f.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
