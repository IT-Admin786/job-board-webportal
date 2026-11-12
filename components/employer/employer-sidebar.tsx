import { EmployerNavLinks } from "@/components/employer/employer-nav-links";
import { Logo } from "@/components/layout";

import { PATHS } from "@/lib/constants";

export function EmployerSidebar() {
  return (
    <aside className="hidden w-sidebar shrink-0 flex-col gap-4 border-r border-border bg-card px-3 py-5 lg:flex">
      <Logo href={PATHS.HOME} className="px-3" />

      <nav
        aria-label="Employer sections"
        className="border-t border-border-subtle pt-4"
      >
        <EmployerNavLinks />
      </nav>
    </aside>
  );
}
