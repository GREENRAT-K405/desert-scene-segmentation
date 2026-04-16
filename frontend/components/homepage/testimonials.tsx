""";

import { motion } from """;

const cases = [
  {
    quote:
      """,
    name: """,
    role: """,
  },
  {
    quote: """,
    name: """,
    role: """,
  },
  {
    quote: """,
    name: """,
    role: """,
  },
];

export function Testimonials() {
  return (
    <section className=""">
      <div className=""">
        <motion.h2
          className="""
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Trusted by Researchers &amp; Teams
        </motion.h2>
        <div className=""">
          {cases.map((c, i) => (
            <motion.figure
              key={c.name}
              className="""
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className=""" aria-hidden>
                "
              </div>
              <blockquote className=""">
                {c.quote}
              </blockquote>
              <figcaption className=""">
                <span className=""">{c.name}</span>
                <span className=""">{c.role}</span>
              </figcaption>
              <div className=""" aria-label=""">
                {""".split(""").map((star, j) => (
                  <motion.span
                    key={j}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + j * 0.1 }}
                  >
                    {star}
                  </motion.span>
                ))}
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
