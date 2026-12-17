import { featuredProjects } from "@/data/portfolio";

import { ArrowDown } from "../icons";

/** How many projects this list shows. */
const LISTED_PROJECTS = 3;

/**
 * A notebook-style contents list for wide screens: the first few featured
 * projects, reachable from the first screen.
 */
export function WorkIndex() {
  return (
    <nav aria-label="Projects" className="hidden self-end lg:block">
      <p className="kicker rise-item">Projects</p>
      <ol className="rise mt-3 border-t border-rule">
        {featuredProjects.slice(0, LISTED_PROJECTS).map((project, index) => (
          <li key={project.slug} className="border-b border-rule">
            <a
              href={`#${project.slug}`}
              className="group flex items-baseline gap-3 py-2 transition-colors hover:text-accent"
            >
              <span className="meta w-5 shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[0.9375rem] leading-tight tracking-[-0.015em] underline decoration-transparent decoration-1 underline-offset-[0.22em] transition-[text-decoration-color] group-hover:decoration-current">
                {project.name}
              </span>
              <span className="meta ml-auto truncate text-right">
                {project.kind}
              </span>
              <ArrowDown className="self-center text-muted group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
