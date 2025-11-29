"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ListTodo, Calendar as CalendarIcon, Map, BookOpen, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
    { name: "Home", href: "/", icon: LayoutDashboard },
    { name: "Schedule", href: "/schedule", icon: ListTodo },
    { name: "Calendar", href: "/calendar", icon: CalendarIcon },
    { name: "Syllabus", href: "/syllabus", icon: Map },
    { name: "Journal", href: "/journal", icon: BookOpen },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden h-screen w-64 flex-col border-r border-border bg-background/50 backdrop-blur-xl md:flex">
            <div className="flex h-20 items-center justify-center border-b border-border">
                <h1 className="font-serif text-2xl font-bold tracking-wider text-primary">
                    LBSNAA
                </h1>
            </div>

            <nav className="flex-1 space-y-2 p-4">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary",
                                isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
                            {item.name}
                            {isActive && (
                                <motion.div
                                    layoutId="active-nav"
                                    className="absolute left-0 h-8 w-1 rounded-r-full bg-primary"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-border p-4">
                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
