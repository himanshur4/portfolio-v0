import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import { ArrowUpRight } from "./icons";

/**
 * A run of short items separated by middle dots. Lines wrap only between items.
 * Each dot sits in the left padding of the item after it, and the whole run is
 * pulled left by that padding and clipped. A dot that would start a line is cut
 * off, so wrapped lines never begin or end with one.
 * Screen readers hear commas instead of "dot".
 */
export function DotList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <p className={cn("overflow-hidden", className)}>
      <span className="-ml-[1.15em] block">
        {items.map((item, i) => (
          <Fragment key={item}>
            <span className="inline-block pl-[1.15em] whitespace-nowrap">
              {/* Centred in the gap: the padding plus the space before this item. */}
              <span
                aria-hidden="true"
                className="-ml-[1.75em] inline-block w-[1.75em] text-center text-faint select-none"
              >
                ·
              </span>
              {item}
              {i < items.length - 1 && <span className="sr-only">,</span>}
            </span>
            {i < items.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </p>
  );
}

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Extra words for screen readers, appended after the visible label. */
  srContext?: string;
}

/** A link that leaves the site: opens in a new tab and says so. */
export function ExternalLink({ href, children, className, srContext }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("link inline-flex items-center gap-[0.3em]", className)}
    >
      <span>
        {children}
        {srContext && <span className="sr-only"> {srContext}</span>}
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
      <ArrowUpRight />
    </a>
  );
}
