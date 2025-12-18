"use client";

import { motion } from "framer-motion";

export default function TimelineCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur rounded-xl p-6 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {children}
    </motion.div>
  );
}
