'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";

export const PBAdvantageSection = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-12  px-4 py-24 md:flex-row md:py-32 bg-blue-100">
      <AdvagantgeCopy />
      <AdvantageCarousel items={advantageItems} />
    </section>
  );
};

const AdvagantgeCopy = () => (
  <div className="max-w-lg text-center md:text-start">
    <h2 className="mb-3 text-4xl font-bold text-gray-600">PB Advantage</h2>
    <div className="mb-6 h-1 w-16 bg-gray-600"></div>
    <p className="mb-6 text-base leading-relaxed text-gray-600">
      When you buy insurance from us, you get more than just financial safety. You also get: our promise of simplifying complex insurance terms and conditions, quick stress-free claims, instant quotes from top insurers and being present for you in the toughest of times.
    </p>
    <a
      href="#"
      className="text-sm font-semibold uppercase  text-gray-600 transition-colors hover:text-gray-700"
    >
      Know more →
    </a>
  </div>
);

const DELAY_IN_MS = 3000;
const TRANSITION_DURATION_IN_SECS = 0.8;

const AdvantageCarousel = ({ items }: { items: AdvantageItemType[] }) => {
  const [index, setIndex] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((pv) => (pv + 1) % items.length);
    }, DELAY_IN_MS);

    return () => clearInterval(interval);
  }, [items.length]);

  const getVisibleItems = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(items[(index + i) % items.length]);
    }
    return result;
  };

  return (
    <div className="flex w-full flex-col gap-6 md:w-auto md:gap-4">
      {getVisibleItems().map((item, idx) => (
        <motion.div
          key={`${index}-${idx}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: TRANSITION_DURATION_IN_SECS }}
          className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-md transition-all hover:shadow-lg hover:scale-105"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
          <div className="relative z-10">
            <p className="text-sm font-semibold text-blue-600 mb-2">{item.category}</p>
            <p className="text-lg font-bold text-slate-900">{item.title}</p>
            <p className="mt-1 text-sm text-slate-600">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PBAdvantageSection;

type AdvantageItemType = {
  id: number;
  category: string;
  title: string;
  description: string;
};

const advantageItems: AdvantageItemType[] = [
  {
    id: 1,
    category: "Best Prices",
    title: "One of the best Prices",
    description: "Guaranteed",
  },
  {
    id: 2,
    category: "Advice",
    title: "Unbiased Advice",
    description: "Keeping customers first",
  },
  {
    id: 3,
    category: "Trust",
    title: "100% Reliable",
    description: "Regulated by IRDAI",
  },
  {
    id: 4,
    category: "Support",
    title: "Claims Support",
    description: "Made stress-free",
  },
  {
    id: 5,
    category: "Help",
    title: "Happy to Help",
    description: "Every day of the week",
  },
];
