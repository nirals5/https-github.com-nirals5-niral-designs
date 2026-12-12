import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { JourneyStep } from "../types";
import { ArrowRight } from "lucide-react";

export default function Journey() {
  const [activeStep, setActiveStep] = useState<string>("systems"); // Phase 02 is selected by default

  const steps: JourneyStep[] = [
    {
      id: "craft",
      label: "Craft & Consumer Experiences",
      title: "Craft & Consumer Experiences",
      description: "Shipped high-traffic consumer interfaces across web, mobile, and 10-ft TV—mastering interaction rigor, accessibility, and user empathy at scale."
    },
    {
      id: "systems",
      label: "Platform Systems & Organizational Leverage",
      title: "Platform Systems & Organizational Leverage",
      description: "Zoomed out from single features to multi-brand design systems, aligning engineering and design leadership to accelerate delivery across surfaces."
    },
    {
      id: "leadership",
      label: "Strategic Leadership & AI Founding",
      title: "Strategic Leadership & AI Founding",
      description: "Leading cross-functional product strategy, mentoring senior designers, pairing business acumen (Stanford LEAD) with zero-to-one AI product creation."
    }
  ];

  const currentStepData = steps.find((step) => step.id === activeStep) || steps[1];

  return (
    <div className="w-full">
      {/* Horizontal / Vertical interactive node flow */}
      <div className="max-w-4xl mx-auto px-4">
        {/* The Node Stepper Container */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 py-8 mb-8 border-b hairline">
          {steps.map((step, idx) => {
            const isActive = step.id === activeStep;
            return (
              <React.Fragment key={step.id}>
                {/* Step Pill */}
                <button
                  onClick={() => setActiveStep(step.id)}
                  className={`relative min-h-11 px-5 py-2.5 rounded-full font-sans text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ink/40 ${
                    isActive
                      ? "text-white shadow-sm"
                      : "bg-paper-deep/60 hover:bg-paper-deep text-ink hover:text-ink-deep"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className="relative z-10">{step.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-journey-tab"
                      className="absolute inset-0 bg-ink rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Arrow Connector between steps */}
                {idx < steps.length - 1 && (
                  <span className="text-ink/30 hidden sm:inline" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Detailed info panel for current step */}
        <div className="bg-white/50 border border-ink/10 rounded-2xl p-6 md:p-8 min-h-[220px] flex flex-col justify-between shadow-sm relative overflow-hidden backdrop-blur-sm">
          {/* Subtle floral/geometric backdrop indicator */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-48 h-48 rounded-full border-2 border-ink/5 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-10"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs uppercase bg-ink/10 text-ink-deep px-2.5 py-1 rounded">
                  Phase 0{steps.findIndex((s) => s.id === activeStep) + 1}
                </span>
              </div>

              <h3 className="font-display font-semibold text-h3 text-ink-deep mb-4">
                {currentStepData.title}
              </h3>

              <p className="text-body text-gray leading-relaxed max-w-2xl">
                {currentStepData.description}
              </p>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
