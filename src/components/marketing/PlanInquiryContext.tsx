"use client";

import React, { createContext, useContext, useState } from "react";
import { X, Sparkles } from "lucide-react";
import { PlanInquiryForm } from "./PlanInquiryForm";

interface PlanInquiryContextValue {
  openInquiry: (defaultPlan?: string) => void;
  closeInquiry: () => void;
}

const PlanInquiryContext = createContext<PlanInquiryContextValue>({
  openInquiry: () => {},
  closeInquiry: () => {},
});

export function usePlanInquiry() {
  return useContext(PlanInquiryContext);
}

export function PlanInquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Growth ($70/mo)");

  const openInquiry = (defaultPlan = "Growth ($70/mo)") => {
    setSelectedPlan(defaultPlan);
    setOpen(true);
  };

  const closeInquiry = () => setOpen(false);

  return (
    <PlanInquiryContext.Provider value={{ openInquiry, closeInquiry }}>
      {children}
      {open && (
        <div
          className="lp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lp-inquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeInquiry();
          }}
        >
          <div className="lp-modal-card">
            <button
              type="button"
              onClick={closeInquiry}
              className="lp-modal-close"
              aria-label="Close inquiry modal"
            >
              <X size={18} />
            </button>

            <div className="lp-pill" style={{ marginBottom: 12 }}>
              <Sparkles size={12} /> Local Panda GMB Manager
            </div>
            <h2 id="lp-inquiry-modal-title" className="lp-modal-title">
              Get Started With Local Panda
            </h2>
            <p className="lp-modal-sub">
              Enter your name, phone number, and preferred plan. Our onboarding team will set up your workspace and reach out right away.
            </p>

            <PlanInquiryForm
              defaultPlan={selectedPlan}
              showMessage={false}
              showEmail={true}
              submitLabel="Submit & Request Access"
            />
          </div>
        </div>
      )}
    </PlanInquiryContext.Provider>
  );
}

export function GetStartedButton({
  plan = "Growth ($70/mo)",
  className = "lp-btn lp-btn-primary",
  children,
}: {
  plan?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { openInquiry } = usePlanInquiry();
  return (
    <button type="button" onClick={() => openInquiry(plan)} className={className}>
      {children}
    </button>
  );
}
