"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

import { EmployerNavLinks } from "@/components/employer/employer-nav-links";
import { Logo } from "@/components/layout";
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui";

import { PATHS } from "@/lib/constants";

/** The sidebar's navigation in a drawer, for screens too narrow to show the sidebar. */
export function EmployerMobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer swipeDirection="left" open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="lg:hidden"
          >
            <Menu className="size-5" />
          </Button>
        }
      />
      <DrawerContent className="h-full w-full max-w-xs">
        <DrawerHeader className="flex-row items-center justify-between border-b border-border-subtle pb-4">
          <DrawerTitle className="sr-only">Menu</DrawerTitle>
          <Logo href={PATHS.HOME} />
          <DrawerClose
            render={
              <Button variant="tertiary" size="icon-sm" aria-label="Close menu">
                <X className="size-4" />
              </Button>
            }
          />
        </DrawerHeader>
        <nav aria-label="Employer sections" className="p-3">
          <EmployerNavLinks onNavigate={() => setIsOpen(false)} />
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
