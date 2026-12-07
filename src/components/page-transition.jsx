import { ViewTransition } from "react";
import { pageTransitionTypes } from "@/data/site";

export default function PageTransition({ children }) {
  return (
    <ViewTransition
      enter={pageTransitionTypes.enter}
      exit={pageTransitionTypes.exit}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
