"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Menu, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { Contact } from "@/lib/schemas";
import { NavNotification } from "@/lib/types/site-header";
import { cn } from "@/lib/utils";
import { useAuth, useSignOut } from "@/hooks";
import { NotificationsMenu } from "./notifications-menu";
import { ProfileMenu } from "./profile-menu";

interface NavLink {
    label: string;
    href: Route;
    isActive?: boolean;
}

interface SiteHeaderProps {
    navLinks?: NavLink[];
    isAuthenticated?: boolean;
    createAccountHref?: Route;
}

const DEFAULT_LINKS: NavLink[] = [
    { label: "Find Jobs", href: PATHS.JOBS.LIST },
    { label: "Schools", href: PATHS.SCHOOLS.LIST },
];

const navLinkVariants = cva(
    "inline-flex min-h-11 items-center text-body-md font-medium text-muted-foreground hover:text-foreground",
    {
        variants: {
            active: {
                true: "font-semibold text-foreground",
                false: "",
            },
        },
        defaultVariants: {
            active: false,
        },
    },
);

interface SiteHeaderNavLinkProps extends VariantProps<typeof navLinkVariants> {
    className?: string;
}

function siteHeaderNavLinkClassName({
    active,
    className,
}: SiteHeaderNavLinkProps) {
    return cn(navLinkVariants({ active }), className);
}

export function SiteHeader({ navLinks = DEFAULT_LINKS }: SiteHeaderProps) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { contact, isEmployer } = useAuth();
    const { signOut } = useSignOut();
    const pathname = usePathname();

    const hasNavLinks = navLinks.length > 0;
    const isLinkActive = (link: NavLink) =>
        link.isActive ?? pathname.startsWith(link.href);

    return (
        <header className="sticky top-0 z-20 border-b border-border bg-card">
            <div className="mx-auto flex h-header max-w-app items-center justify-between gap-6 px-6">
                <div className="flex items-center gap-8">
                    <Logo />
                    {hasNavLinks && (
                        <nav
                            className="hidden items-center gap-6 desktop-sm:flex"
                            aria-label="Primary"
                        >
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={siteHeaderNavLinkClassName({
                                        active: isLinkActive(link),
                                    })}
                                    aria-current={isLinkActive(link) ? "page" : undefined}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-3 desktop-sm:flex">
                        <AuthActions
                            contact={contact}
                            isEmployer={isEmployer()}
                            onSignOut={signOut}
                        />
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label={drawerOpen ? "Close menu" : "Open menu"}
                        aria-expanded={drawerOpen}
                        className="desktop-sm:hidden"
                        onClick={() => setDrawerOpen((value) => !value)}
                    >
                        {drawerOpen ? <X /> : <Menu />}
                    </Button>
                </div>
            </div>

            {drawerOpen && (
                <div className="flex flex-col gap-4 border-t border-border px-6 py-4 desktop-sm:hidden">
                    <div className="flex items-center gap-3 border-t border-border-subtle pt-4">
                        {contact ? (
                            <div className="-ml-2">
                                <ProfileMenu contact={contact} onSignOut={signOut} />
                            </div>
                        ) : (
                            <SignInButton />
                        )}
                        <div className="ml-auto">
                            <NotificationsMenu />
                        </div>
                    </div>
                    <nav aria-label="Mobile" className="flex flex-col">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={siteHeaderNavLinkClassName({
                                    active: isLinkActive(link),
                                })}
                                aria-current={isLinkActive(link) ? "page" : undefined}
                                onClick={() => setDrawerOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href={
                                isEmployer() ? PATHS.EMPLOYER.DASHBOARD : PATHS.EMPLOYER.SIGN_UP
                            }
                            className={siteHeaderNavLinkClassName({})}
                            onClick={() => setDrawerOpen(false)}
                        >
                            For Employers
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}

interface AuthActionsProps {
    contact: Contact | null | undefined;
    isEmployer: boolean;
    onSignOut: () => void;
    notifications?: NavNotification[];
    unreadCount?: number;
    onNavigate?: (itemId: string) => void;
    onOpenHelp?: () => void;
    onMarkAllRead?: () => void;
    onSelectNotification?: (id: string) => void;
    onViewAllNotifications?: () => void;
    onOpenNotificationSettings?: () => void;
}

function AuthActions({
    contact,
    onSignOut,
    notifications,
    unreadCount,
    onNavigate,
    onOpenHelp,
    onMarkAllRead,
    onSelectNotification,
    onViewAllNotifications,
    onOpenNotificationSettings,
}: AuthActionsProps) {
    return (
        <>
            <NotificationsMenu
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkAllRead={onMarkAllRead}
                onSelectNotification={onSelectNotification}
                onViewAll={onViewAllNotifications}
                onOpenSettings={onOpenNotificationSettings}
            />
            {contact ? (
                <ProfileMenu
                    contact={contact}
                    onNavigate={onNavigate}
                    onOpenHelp={onOpenHelp}
                    onSignOut={onSignOut}
                />
            ) : (
                <SignInButton />
            )}
            <Button href={PATHS.EMPLOYER.DASHBOARD} size="sm" variant="link">
                For Employers
            </Button>
        </>
    );
}

function SignInButton() {
    return (
        <Button
            href={PATHS.CANDIDATE.SIGN_IN}
            size="sm"
            variant="link"
            className="font-semibold"
        >
            Sign In
        </Button>
    );
}
