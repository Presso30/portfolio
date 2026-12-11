"use client";
/* Frise d'Aceternity UI (ui.aceternity.com/components/timeline), adaptée : sans en-tête intégré,
   aux couleurs du site, dates en DM Mono. Le trait bleu se remplit au défilement. */
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(() => ref.current && setHeight(ref.current.getBoundingClientRect().height));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 30%", "end 60%"] });
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full" ref={containerRef}>
      <div ref={ref} className="relative">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-8 first:pt-0 md:gap-10 md:pt-14">
            <div className="sticky top-28 z-10 flex flex-col items-center self-start md:w-56 md:flex-none md:flex-row">
              <div className="absolute left-0 flex size-8 items-center justify-center rounded-full bg-background">
                <div className="size-3 rounded-full border border-input bg-surface-2" />
              </div>
              <p className="hidden font-mono text-sm text-muted-foreground md:block md:pl-14">{item.title}</p>
            </div>
            <div className="relative w-full pl-14 md:pl-0">
              <p className="mb-2 font-mono text-sm text-muted-foreground md:hidden">{item.title}</p>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute top-0 left-[15px] w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,transparent,var(--line)_8%,var(--line)_92%,transparent)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-cornflower via-cornflower/60 to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
