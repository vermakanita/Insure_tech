"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import useMeasure from "react-use-measure";

const CARD_WIDTH = 350;
const MARGIN = 20;
const CARD_SIZE = CARD_WIDTH + MARGIN;

const BREAKPOINTS = {
  sm: 640,
  lg: 1024,
};

const TestimonialCarousel = () => {
  const [ref, { width }] = useMeasure();
  const [offset, setOffset] = useState(0);

  const CARD_BUFFER =
    width > BREAKPOINTS.lg ? 3 : width > BREAKPOINTS.sm ? 2 : 1;

  const CAN_SHIFT_LEFT = offset < 0;

  const CAN_SHIFT_RIGHT =
    Math.abs(offset) < CARD_SIZE * (testimonials.length - CARD_BUFFER);

  const shiftLeft = () => {
    if (!CAN_SHIFT_LEFT) return;
    setOffset((pv) => (pv += CARD_SIZE));
  };

  const shiftRight = () => {
    if (!CAN_SHIFT_RIGHT) return;
    setOffset((pv) => (pv -= CARD_SIZE));
  };

  return (
    <section className="bg-white py-16" ref={ref}>
      <div className="relative overflow-hidden p-4">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-slate-900">
                What Our Customers Are Saying
              </h2>
              <div className="mt-2 h-1 w-24 bg-blue-600"></div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className={`rounded-lg border-2 border-blue-600 bg-white p-2 text-blue-600 transition-all hover:bg-blue-50 ${
                  CAN_SHIFT_LEFT ? "" : "opacity-30"
                }`}
                disabled={!CAN_SHIFT_LEFT}
                onClick={shiftLeft}
              >
                <FiArrowLeft size={20} />
              </button>
              <button
                className={`rounded-lg border-2 border-blue-600 bg-white p-2 text-blue-600 transition-all hover:bg-blue-50 ${
                  CAN_SHIFT_RIGHT ? "" : "opacity-30"
                }`}
                disabled={!CAN_SHIFT_RIGHT}
                onClick={shiftRight}
              >
                <FiArrowRight size={20} />
              </button>
            </div>
          </div>
          <motion.div
            animate={{ x: offset }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
            className="flex"
          >
            {testimonials.map((testimonial) => (
              <Testimonial key={testimonial.id} {...testimonial} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonial = ({ id, name, quote, subtext }: TestimonialType) => {
  return (
    <motion.div
      className="relative shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-8 shadow-md transition-all hover:shadow-xl hover:scale-105"
      style={{
        width: CARD_WIDTH,
        marginRight: MARGIN,
      }}
      whileHover={{ y: -8 }}
    >
      <div className="mb-4 text-3xl text-blue-600">"</div>
      <p className="mb-4 text-slate-700">{quote}</p>
      <p className="font-semibold text-slate-900">{name}</p>
      <p className="text-sm text-slate-500">{subtext}</p>
    </motion.div>
  );
};

export default TestimonialCarousel;

type TestimonialType = {
  id: number;
  name: string;
  quote: string;
  subtext: string;
};

const testimonials: TestimonialType[] = [
  {
    id: 1,
    name: "Neha Jain",
    quote: "You are doing a great job. Proud to be a customer of InsureTech.",
    subtext: "Customer",
  },
  {
    id: 2,
    name: "Urvashi Solanki",
    quote: "I did not even need help from an agent! This is very good!",
    subtext: "Customer",
  },
  {
    id: 3,
    name: "Sonia Khanna",
    quote: "Got good deal without agent calling or speaking to anyone!!",
    subtext: "Customer",
  },
  {
    id: 4,
    name: "Rajesh Kumar",
    quote: "Best platform for comparing insurance policies with ease.",
    subtext: "Customer",
  },
  {
    id: 5,
    name: "Priya Singh",
    quote:
      "Excellent customer support and transparent pricing. Highly recommended!",
    subtext: "Customer",
  },
];
