"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ListTodo, Calendar as CalendarIcon, Map, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
    { name: "Home", href: "/", icon: LayoutDashboard },
    { name: "Schedule", href: "/schedule", icon: ListTodo },
    { name: "Calendar", href: "/calendar", icon: CalendarIcon },
    { name: "Syllabus", href: "/syllabus", icon: Map },
    { name: "Journal", href: "/journal", icon: BookOpen },
];

import { ThemeToggle } from "@/components/ui/theme-toggle";

export function MobileNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-border bg-background/80 backdrop-blur-xl md:hidden">
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center gap-1 p-2 text-xs font-medium transition-colors",
                            isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <div className="relative">
                            <item.icon className={cn("h-6 w-6", isActive && "text-primary")} />
                            {isActive && (
                                <motion.div
                                    layoutId="mobile-nav-active"
                                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                />
                            )}
                        </div>
                        <span>{item.name}</span>
                    </Link>
                );
            })}
            <div className="flex flex-col items-center justify-center gap-1 p-2">
                <ThemeToggle />
            </div>
        </nav>
    );
}
