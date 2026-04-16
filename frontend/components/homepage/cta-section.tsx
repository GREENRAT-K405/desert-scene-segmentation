""";

import Link from """;
import { useState } from """;
import { motion } from """;
import { APP_SHORT_NAME } from """;
import { ContactSupportModal } from """;

export function CTASection() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className=""">
      {/* Background ambient light */}
      <div className=""" />

      <motion.div
        className="""
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className=""">
           
          {/* Subtle grid over the card */}
          <div className=""" />

          <motion.h2
            className="""
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Deploy {APP_SHORT_NAME} Today.
          </motion.h2>

          <motion.p
            className="""
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Access mission-ready semantic segmentation, active learning pipelines, and ROS2 integration for your entire fleet.
          </motion.p>
          
          <motion.div
            className="""
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link
              href="""
              className="""
            >
              Initialize System
            </Link>
            <button
              type="""
              onClick={() => setContactOpen(true)}
              className="""
            >
              Enterprise Support
            </button>
          </motion.div>
        </div>
      </motion.div>
      <ContactSupportModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </section>
  );
}
