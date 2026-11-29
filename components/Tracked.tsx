"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: "cv_download" | "contact_click" | "linkedin_click" | "explore_work";
  eventData?: Record<string, string>;
};

/** An <a> that records a privacy-friendly Vercel Analytics custom event when clicked. */
export function TrackedLink({ event, eventData, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        try {
          track(event, eventData);
        } catch {
          /* analytics must never break navigation */
        }
        onClick?.(e);
      }}
    />
  );
}

/** Records a case_study_view event once per page view. */
export function CaseStudyView({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      track("case_study_view", { slug });
    } catch {
      /* ignore */
    }
  }, [slug]);
  return null;
}
