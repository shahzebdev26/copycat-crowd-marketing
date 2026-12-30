import type { ReactNode } from "react";
import { ON_PLAY_STORE, PLAY_URL } from "@/lib/site";

/** The Google Play button. Until the game is published it is a plain "coming soon" label, not a link to a missing page. */
export function PlayLink({ className, children }: { className: string; children: ReactNode }) {
  if (ON_PLAY_STORE) return <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  return <span className={`${className} cursor-default!`}>{children}</span>;
}
