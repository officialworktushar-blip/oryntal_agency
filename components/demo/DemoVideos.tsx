"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProtectedVideo from "@/components/demo/ProtectedVideo";
import { demoVideos } from "@/lib/content/demoVideos";

export default function DemoVideos() {
  return (
    <section
      id="demo-videos"
      aria-labelledby="demo-videos-title"
      className="relative scroll-mt-24 bg-brand-wash py-16 md:py-24"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0.6, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow tracking-[0.2em]">{demoVideos.eyebrow}</span>
          <h2
            id="demo-videos-title"
            className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            {demoVideos.heading}
          </h2>
          <p className="mt-3 text-muted">{demoVideos.sub}</p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {demoVideos.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0.6, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
              className="rounded-2xl border border-line bg-white p-4 shadow-card"
            >
              <ProtectedVideo src={item.src} title={item.title} />
              <h3 className="mt-4 text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.caption}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0.6, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center gap-3 text-center"
        >
          <a
            href={demoVideos.ctaHref}
            className="group inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-cta transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            {demoVideos.ctaLabel}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <p className="text-xs text-muted">{demoVideos.note}</p>
        </motion.div>
      </div>
    </section>
  );
}
