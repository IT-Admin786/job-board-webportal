"use client";

import { ChevronDown, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { IconMenuItem } from "@/components/common";
import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";

import {
  EMPLOYER_PROFILE_MENU_ITEMS,
  PROFILE_MENU_ITEMS,
} from "@/lib/constants/site-header";
import { Contact } from "@/lib/schemas";
import type { ProfileMenuItem } from "@/lib/types/site-header";
import { getFullName, hasText } from "@/lib/utils";

interface ProfileMenuProps {
  contact: Contact;
  items?: ProfileMenuItem[];
  onNavigate?: (itemId: string) => void;
  onOpenHelp?: () => void;
  onSignOut?: () => void;
}

export function ProfileMenu({
  contact,
  items,
  onNavigate,
  onSignOut,
}: ProfileMenuProps) {
  const pathname = usePathname();
  const router = useRouter();
  const fullName = getFullName(contact.firstName, contact.lastName);
  const email = contact.emails[0]?.email;
  const isEmployerPath = pathname.startsWith("/employers");
  const menuItems =
    items ??
    (isEmployerPath ? EMPLOYER_PROFILE_MENU_ITEMS : PROFILE_MENU_ITEMS);

  function handleNavigation({
    href,
    id,
  }: Pick<ProfileMenuItem, "href" | "id">) {
    if (href !== undefined) {
      router.push(href);
    }
    onNavigate?.(id);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="transparent"
          aria-label={`Account menu for ${fullName}`}
          className="min-h-11 gap-2 rounded-full px-2 py-1 font-medium text-muted-foreground hover:bg-secondary"
        >
          <Avatar
            name={fullName}
            imageUrl={contact.profileUrl ?? undefined}
            size={40}
            shape="circle"
          />
          <span className="flex items-center gap-1">
            <span className="text-body-sm text-foreground">
              {contact.firstName}
            </span>
            <ChevronDown className="size-3" />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-60 p-0">
        <DropdownMenuLabel className="flex flex-col gap-1 p-4">
          <span className="text-body-md font-semibold text-foreground">
            {fullName}
          </span>
          {hasText(email) ? (
            <span className="text-caption font-normal text-muted-foreground">
              {email}
            </span>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-0 my-0" />

        <DropdownMenuGroup className="p-2">
          {menuItems.map(({ id, label, icon, href }) => (
            <IconMenuItem
              key={id}
              icon={icon}
              onSelect={() => handleNavigation({ href, id })}
            >
              {label}
            </IconMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="mx-0 my-0" />

        <DropdownMenuGroup className="p-2">
          <IconMenuItem icon={LogOut} onSelect={onSignOut}>
            Sign Out
          </IconMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
